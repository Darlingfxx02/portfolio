#version 300 es
precision highp float;

layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in float aPhotoWeight;

uniform vec2 uTilt;
uniform float uCameraDistance;
uniform vec2 uPhotoHalfSize;
uniform float uViewportAspect;

out vec3 vPosition;
out vec3 vNormal;
out vec2 vUV;
out float vPhotoWeight;

vec3 rotateCard(vec3 point) {
  float cx = cos(uTilt.x);
  float sx = sin(uTilt.x);
  float cy = cos(uTilt.y);
  float sy = sin(uTilt.y);
  point.yz = mat2(cx, sx, -sx, cx) * point.yz;
  point.xz = mat2(cy, -sy, sy, cy) * point.xz;
  return point;
}

void main() {
  vPosition = rotateCard(aPosition);
  vNormal = rotateCard(aNormal);
  vUV = aPosition.xy / (2.0 * uPhotoHalfSize) + 0.5;
  vPhotoWeight = aPhotoWeight;

  // Perspective projection with a 0.1 near plane and a 12.0 far plane.
  float depth = uCameraDistance - vPosition.z;
  vec2 projected = vPosition.xy * vec2(1.0, uViewportAspect) * 3.54;
  gl_Position = vec4(projected, depth * 1.016807 - 0.201681, depth);
}
