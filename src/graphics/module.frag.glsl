#version 300 es
precision highp float;

in vec3 n;
in vec3 pos;
in vec3 local;
in vec3 paint;
flat in float surface;
uniform float highlight;
out vec4 color;

void main() {
  vec3 normal = normalize(n);
  vec3 view = normalize(vec3(-pos.xy, 930.0));
  vec3 reflected = reflect(-view, normal);
  float rim = pow(1.0 - clamp(dot(normal, view), 0., 1.), 3.);
  float key = max(0., dot(normal, normalize(vec3(-.62, .81, .48))));
  float sky = smoothstep(-.76, .96, reflected.y);
  float edge = 1. - smoothstep(.01, .21, abs(reflected.x + .32 * reflected.y + .57));
  float skylight = smoothstep(.58, .92, reflected.y - .35 * reflected.x);
  float glint = .24 * edge + .25 * skylight + .15 * pow(abs(reflected.x), 12.);
  vec3 cool = vec3(.89, .93, 1.);
  vec3 shade = paint * (.62 + .44 * key);

  if (surface == 1.) {
    // Softbox above the enamel, with a violet reflection on the shaded edge.
    float sheen = smoothstep(-.25, .95, reflected.x + reflected.y - pos.x / 270.);
    float bounce = smoothstep(-30., 32., local.y);
    shade = paint * (.64 + .28 * key + .12 * sky + .14 * bounce);
    shade += vec3(.08, .025, .09) * sheen;
    shade = mix(shade, cool, min(.92, .17 * sky + .81 * rim + glint));
  } else if (surface == 2.) {
    shade = paint;
  } else if (surface == 0. || surface == 4.) {
    // Satin aluminium. Keep the side facing away from the key light cool.
    float reflection = .5 + .5 * sin(.016 * pos.x + .007 * pos.y);
    shade = paint * (.63 + .28 * key + .09 * reflection) + vec3(.0, .012, .055);
    shade = mix(shade, vec3(1.), min(.94, .13 * sky + .58 * rim + glint));
    if (surface == 4.) {
      // The stack shades the middle of the support plates in model space.
      float shadow = 1. - smoothstep(.52, 1.1, length(local.xz / vec2(111., 86.)));
      shade *= 1. - vec3(.31, .26, .13) * shadow * max(0., normal.y);
    }
  }
  shade = mix(shade, vec3(.58, .76, 1.), highlight * (.37 - .22 * sky));
  color = vec4(shade, 1.);
}
