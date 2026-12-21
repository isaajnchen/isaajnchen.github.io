---
layout: post
order: 1
title: 3 lb Combat Robot - <i>Sharp Cheddar</i>
subtitle: August 2026 - Present
description: Working in a team of 4, I helped design and build a 3-pound combat robot, focusing on the weapon transmission and preventive maintenance. This was my first time building in the 3 pound weight class, also known as Beetleweight, where there is no restriction on materials.
skills:
  - Parametric CAD (Onshape)
  - 3D Printing
  - Preventive Maintenance
  - Electromechanical Assembly and Troubleshooting

main-image: /sharp-cheddar.jpg
---

<div style="margin-top: 10px; margin-bottom: 10px;">
{% include image-gallery.html images="cad-render.png" height="340" captions="Full assembly in Onshape" %}
</div>

As a builder on Berkeley's combat robotics team, I design hardware with maintainability in mind, perform high-pressure repairs during competitions, and fabricate rapid 3D-printed prototypes to test pulley tension. My 4-person robotics team competed with our 3-lb robot, Sharp Cheddar. Between matches, we implemented preventive maintenance, rapid repairs, and equipment validation. It was a great experience in teamwork and troubleshooting under time pressure.

Weapon at a Glance
---

| | |
|---|---|
| Weapon | Single-tooth beater, heat-treated 4340 steel, 42.1 mm impactor radius |
| Weapon speed | 16,730 rpm |
| Tip speed | 74 m/s (about 166 mph, under the 250 mph safety limit) |
| Stored kinetic energy | 476 J (450 J target) |
| Bite | 17.1 mm at 8 mph closing speed |
| Weapon motor | 1300 kV brushless |
| Belt | MB-section V-belt, 6 mm wide, 230 mm purchased length |
| Reduction | 1.1:1 |
| Output pulley | Purchased MB30 V-belt pulley, 30 mm pitch diameter |
| Input pulley | Custom 3D-printed nylon, bolted through 3 holes into the motor can's M3 taps, 27.273 mm pitch diameter, MB groove 5.25 mm deep and 6.728 mm wide |
| Center-to-center distance | 71.625 mm, set on the tension rig |

<span style="font-size: 13px">Weapon speed, tip speed, energy, and bite were calculated at our earlier 1.15:1 reduction.</span>

Brief Design Review
---

<b>Weapon</b>
 - Single-tooth beater machined by an outside shop from heat-treated 4340 steel
 - Mounted on a tapped hollow steel shaft with premade 10 mm inserts
 - No internal fillets, to keep it simple to machine

<div style="margin-top: 10px; margin-bottom: 30px;">
{% include image-gallery.html images="weapon-cad.png, weapon-profile.png" height="240" captions="Beater weapon in Onshape|Side profile of the single tooth" %}
</div>

<b>V-Belt Weapon Transmission</b>
 - Purchased MB30 pulley on the weapon shaft, 3D-printed nylon input pulley on the weapon motor, and 6 mm wide MB V-belts
 - Belt drive keeps the motor out of the weapon's direct impact load path
 - V-belt allows for slippage, which a toothed timing belt doesn't, while still having better operating tension and friction than a flat belt
 - Onshape model built around a variable table, so changing the reduction ratio automatically resizes the input pulley, groove geometry, and belt length

<b>Custom Pulley Mounting</b>

Rather than putting a stock pulley on the motor shaft, I designed a custom 3D-printed nylon input pulley with 3 through holes that bolt straight into the 3 tapped M3 holes on the weapon motor's rotating can (14 mm bolt circle). Mounting on the can kept the transmission compact enough to leave room for the battery. Additionally, it let us choose our own reduction instead of being limited to stock pulley sizes. Moreover, moving from a 1.15:1 to a 1.1:1 reduction enlarged the input pulley, giving 0.736 mm more nylon around those fastener holes.

Since CAD only gives a nominal belt length (about 230 mm), I printed a tension rig with an adjustable center-to-center distance in order to find the real operating tension and true center distance. From this rig, we set our final center-to-center distance at 71.625 mm.

<div style="margin-top: 10px; margin-bottom: 30px;">
{% include image-gallery.html images="cad-transmission.png, belt-variables.png" height="280" captions="Weapon transmission with the top plate removed|Variable table driving the belt and pulley geometry" %}
</div>

<div style="margin-top: 10px; margin-bottom: 30px;">
{% include image-gallery.html images="input-pulley-drawing.png, v-groove-section.png" height="320" captions="Motor can bolt pattern the input pulley mounts to|MB V-belt seated in the pulley groove" %}
</div>

<div style="margin-top: 10px; margin-bottom: 30px;">
{% include image-gallery.html images="tension-rig.jpg" height="360" captions="3D-printed tension rig with adjustable center-to-center distance" %}
</div>

<b>Drive and Wheels</b>
 - 2-wheel brushless direct drive to save space and weight, with 63 mm wheels
 - Polyurethane tires cast in a mold around printed 95A TPU hubs, with an alignment nub, holes for demolding, and a heavy weight holding the hub down while curing
 - 0.04" spring steel cleats around the wheel for traction

<div style="margin-top: 10px; margin-bottom: 30px;">
{% include image-gallery.html images="wheel-design.png" height="300" captions="Wheel hub, cleat, and casting mold" %}
</div>

<b>Armor and Frame</b>
 - Sloped 95A TPU armor on standoffs: 30° and 10 mm thick on the sides, 10° and 6 mm thick on the back
 - UHMW forks bolted to the armor only, so hits don't tear the frame, with a 45° tip to resist bending upward
 - UHMW side and back plates, with carbon fiber top and bottom plates

Improvising Without Our Weapon
---

With our custom weapon not arriving in time for competition, we had to improvise with a substitute. Since the substitute weapon was narrower and didn't take up the whole shaft length between the chassis frames, we 3D printed spacers to fill the extra space on the weapon shaft, keeping the weapon centered and the belt in line with the pulleys. Thus, we were still able to compete with a fully functional weapon transmission.

<div style="margin-top: 10px; margin-bottom: 30px;">
{% include image-gallery.html images="top-down.jpg, assembled.jpg" height="380" captions="Top-down view with the substitute weapon and printed spacer|Final assembly on the workbench" %}
</div>

Maintenance Procedure
---

I established a 2-person preventive maintenance, servicing, and cross-check protocol that we ran between every match:

1. <b>Split the bench in half.</b> We split the work of assembling the structure and chassis by splitting the workbench physically in half, with all the fasteners on the left belonging to the person on the left, and fasteners on the right belonging to the person on the right, so there was no workspace interference.
2. <b>Swap sides and cross-check.</b> Once both halves were done, we swapped sides and checked each other's fastener tightness, conductor insulation, and electronics packaging.
3. <b>Use the hub tip as a reference.</b> To ensure wheel-chassis clearance while having uniform alignment on both sides for straight driving, I devised using the tip of the hubs as the reference to be flush to our wheel hubs, so that we would have uniform alignment with a clear physical reference every time.
4. <b>Counter-hold the weapon shaft.</b> Then, since the weapon shaft rotates when being tightened from one end, 2 people work together by inserting a hex key on both ends. One person turns, and the other person holds stationary. This way, we can properly tighten both sides simultaneously.
5. <b>Free spin check.</b> Since visually checking the belt is not enough to ensure pulley-belt alignment, we did a free spin check by turning the input pulley to make sure the belt transmitted rotation to the weapon without slipping or binding.
6. <b>Attach the top plate.</b> Lastly, once every check was done, we attached the top plate, and the robot was ready for the next match.

Results and Lessons
---

<div style="margin-top: 10px; margin-bottom: 30px;">
<video controls preload="metadata" playsinline poster="/projects/3-lb-sharp-cheddar/fight-poster.jpg" style="width: 100%; border-radius: 12px; background: #000;">
  <source src="/projects/3-lb-sharp-cheddar/fight.mp4" type="video/mp4">
</video>
<p style="font-size: 13px; margin-top: 6px;">Sharp Cheddar vs. Helleborongus</p>
</div>

My proudest moment was seeing the successful spin-up and reliable operation of our weapon transmission, of which I was the principal designer.

One of the biggest lessons we took away from our competition was the need for stronger structural constraints and additional fastening points on the transmission, as we observed V-belt tension bending the input pulley mounting out of alignment with the weapon shaft.
