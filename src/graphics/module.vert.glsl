#version 300 es
precision highp float;

layout(location = 0) in vec3 point;
layout(location = 1) in vec3 normal;
layout(location = 2) in vec3 pigment;
layout(location = 3) in float material;
uniform mat3 camera;
uniform mat3 rotation;
uniform vec4 positionScale;
uniform vec2 halfSize;

out vec3 n;
out vec3 pos;
out vec3 local;
out vec3 paint;
flat out float surface;

void main() {
  pos = camera * (rotation * point * positionScale.w + positionScale.xyz);
  gl_Position = vec4(pos.xy / halfSize, -pos.z / 540.0, 1.0);
  n = camera * rotation * normal;
  local = point;
  paint = pigment;
  surface = material;
}
