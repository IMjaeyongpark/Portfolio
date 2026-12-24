#version 300 es
precision highp float;

in vec3 n;
in vec3 pos;
in vec3 paint;
flat in float surface;
uniform float highlight;
out vec4 color;

void main() {
  vec3 normal = normalize(n);
  vec3 view = normalize(vec3(-pos.xy, 930.0));
  vec3 reflected = reflect(-view, normal);
  float rim = pow(1.0 - clamp(dot(normal, view), 0.0, 1.0), 3.0);
  float diffuse = max(0.0, dot(normal, normalize(vec3(-.55,.84,.44))));
  float sky = smoothstep(-.65,.9,reflected.y);
  // Long studio softboxes, reflected differently on each bevel.
  float strip = 1.0 - smoothstep(.04,.23,abs(reflected.x + .35 * reflected.y + .57));
  float windowLight = smoothstep(.64,.76,reflected.y - .27 * reflected.x);
  float edge = pow(abs(reflected.x), 16.0);
  vec3 cool = vec3(.92,.97,1.);
  vec3 lighting = vec3(.49,.51,.53) + vec3(.59,.56,.53) * diffuse;
  vec3 shade = paint * lighting;
  float glint = strip * .32 + windowLight * .46 + edge * .43;
  if (surface == 1.) {
    // Tinted, polished VM casings and the deployment track.
    float band = smoothstep(.32,.95,reflected.x + reflected.y - pos.x / 235.);
    shade = paint * (.68 + .47 * sky + .35 * diffuse);
    shade += vec3(.23,.24,.25) * band + vec3(.08,.085,.09) * sky;
    shade += cool * (.55 * rim + glint * .72);
  } else if (surface == 2.) {
    shade = paint;
  } else if (surface == 0.) {
    shade *= .83 + .19 * sky + .13 * sin(pos.x * .02 + pos.y * .009);
    shade += cool * (glint + .38 * rim) + .11 * sky;
  }
  shade += vec3(.035,.102,.22) * highlight * (.53 + .47 * sky);
  color = vec4(shade, 1.);
}
