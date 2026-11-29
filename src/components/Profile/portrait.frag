#version 300 es
precision highp float;

uniform sampler2D uPhoto;
uniform float uCameraDistance;
uniform float uFoilPhase;

in vec3 vPosition;
in vec3 vNormal;
in vec2 vUV;
in float vPhotoWeight;
out vec4 outColor;

// GGX microfacet highlights with Smith visibility and Schlick Fresnel.
vec3 lightSurface(vec3 pos, vec3 radiance, vec3 n, vec3 v, vec3 albedo, float roughness) {
  vec3 l = normalize(pos - vPosition);
  vec3 h = normalize(l + v);
  float noL = max(dot(n, l), 0.0);
  float noV = max(dot(n, v), 0.001);
  float noH = max(dot(n, h), 0.0);
  float voH = max(dot(v, h), 0.0);
  float alpha2 = pow(roughness, 4.0);
  float denominator = noH * noH * (alpha2 - 1.0) + 1.0;
  float distribution = alpha2 / (3.141593 * denominator * denominator);
  float viewMask = noV + sqrt(alpha2 + (1.0 - alpha2) * noV * noV);
  float lightMask = noL + sqrt(alpha2 + (1.0 - alpha2) * noL * noL);
  float f0 = mix(0.10, 0.035, vPhotoWeight);
  float fresnel = f0 + (1.0 - f0) * pow(1.0 - voH, 5.0);
  float specular = distribution * fresnel / (viewMask * lightMask);
  return radiance * noL * (albedo * (1.0 - fresnel) + specular * 0.62);
}

vec3 toSrgb(vec3 color) {
  return mix(
    color * 12.92,
    1.055 * pow(color, vec3(1.0 / 2.4)) - 0.055,
    step(vec3(0.0031308), color)
  );
}

float hashCell(vec2 cell) {
  return fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
}

vec3 spectrum(float phase) {
  return 0.55 + 0.45 * cos(6.283185 * (phase + vec3(0.0, 0.33, 0.67)));
}

vec3 holofoil(vec3 normal, vec3 view) {
  vec2 uv = clamp(vUV, 0.0, 1.0);
  vec2 p = (uv - 0.5) * vec2(1.0, 1.5);
  vec3 lamp = normalize(vec3(-0.6 + 0.28 * sin(uFoilPhase), 0.54 + 0.16 * cos(uFoilPhase), 1.0));
  vec2 reflection = reflect(-lamp, normal).xy - view.xy;
  float sweep = dot(p, vec2(0.86, 0.51)) + dot(reflection, vec2(0.48, 0.28));
  float hue = sweep * 1.18 + reflection.y * 0.34 + 0.08 * sin(uFoilPhase);
  float band = pow(0.5 + 0.5 * cos(sweep * 11.0), 4.0);
  float streakDistance = sweep + 0.08 + 0.10 * sin(p.y * 5.0);
  float streak = exp(-95.0 * streakDistance * streakDistance);

  vec2 cells = mat2(0.91, 0.41, -0.41, 0.91) * p * 13.0;
  float facet = hashCell(floor(cells));
  vec2 tile = abs(fract(cells) - 0.5);
  float diamond = 1.0 - smoothstep(0.25, 0.47, tile.x + tile.y);
  float facetLight = diamond * pow(0.5 + 0.5 * cos(facet * 14.0 - sweep * 13.0), 6.0);

  vec2 grain = p * 58.0;
  float grainSeed = hashCell(floor(grain));
  vec2 grainPoint = abs(fract(grain) - 0.5);
  float sparkle = (1.0 - smoothstep(0.04, 0.29, grainPoint.x + grainPoint.y))
    * step(0.87, grainSeed) * pow(0.5 + 0.5 * cos(grainSeed * 51.0 + sweep * 16.0), 8.0);
  float groovePhase = dot(p, vec2(1.0, 0.48)) * 408.0;
  float grooves = pow(0.5 + 0.5 * cos(groovePhase), 8.0)
    * (1.0 - smoothstep(1.1, 3.4, fwidth(groovePhase)));

  float margin = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
  float frame = 1.0 - smoothstep(0.02, 0.085, margin);
  float portraitMask = smoothstep(0.17, 0.64, length((uv - vec2(0.5, 0.66)) * vec2(1.18, 1.55)));
  float foilMask = max(portraitMask, frame);

  vec3 foil = spectrum(hue) * (band * 0.20 + streak * 0.15 + band * grooves * 0.29);
  foil += spectrum(hue + facet * 0.56) * facetLight * (0.12 + band * 0.26);
  foil += spectrum(hue + grainSeed) * sparkle * (0.18 + streak * 0.50);
  foil += spectrum(hue + 0.15) * frame * (0.11 + band * 0.24);
  vec3 glare = vec3(0.14, 0.15, 0.16) * streak * (0.22 + foilMask);
  return (foil * mix(0.065, 1.0, foilMask) + glare) * vPhotoWeight;
}

void main() {
  vec3 normal = normalize(vNormal);
  vec3 view = normalize(vec3(0.0, 0.0, uCameraDistance) - vPosition);
  vec3 photo = texture(uPhoto, vUV).rgb;
  vec3 edge = vec3(0.115, 0.133, 0.14);
  vec3 albedo = mix(edge, photo, vPhotoWeight);
  float roughness = mix(0.29, 0.46, vPhotoWeight);
  vec3 color = albedo * mix(0.36, 0.66, vPhotoWeight);
  color += lightSurface(vec3(-3.2, 4.2, 6.0), vec3(0.44, 0.41, 0.38), normal, view, albedo, roughness);
  color += lightSurface(vec3(3.5, -1.8, 4.4), vec3(0.12, 0.15, 0.19), normal, view, albedo, roughness);
  color += lightSurface(vec3(4.0, 3.5, -1.4), vec3(0.24, 0.41, 0.37), normal, view, albedo, roughness);
  color += holofoil(normal, view);
  outColor = vec4(toSrgb(max(color, vec3(0.0))), 1.0);
}
