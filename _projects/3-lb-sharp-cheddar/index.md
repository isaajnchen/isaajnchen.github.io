---
layout: post
title: 3 lb Combat Robot - <i>Sharp Cheddar</i>
subtitle: August 2026 - Present
description: Working in a team of 4, I helped design and build a 3-pound combat robot. As principal designer of the weapon transmission, I modeled and prototyped a 1.1:1 V-belt drive, then established our team's preventive maintenance and cross-check protocol for competition day.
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

As a builder on Berkeley's combat robotics team, I design hardware with maintainability in mind, perform high-pressure repairs during competitions, and fabricate rapid 3D-printed prototypes to test pulley tension. My 4-person team competed with our 3-lb robot, Sharp Cheddar. Between matches, we implemented preventive maintenance, rapid repairs, and equipment validation. It was a great experience in teamwork and troubleshooting under time pressure.

Weapon at a Glance
---

| | |
|---|---|
| Drive | 1.1:1 V-belt transmission |
| Energy target | 450 J stored kinetic energy |
| Safety limit | 250 mph maximum tip speed |
| Pulley pitch diameters | 27.273 mm input, 30 mm output |
| Center-to-center distance | 71.625 mm |
| Belt pitch length | 233.24 mm |

Brief Design Review
---

<b>V-Belt Weapon Transmission</b>
 - A slight 1.1:1 reduction reaches the 450 J energy target while keeping the weapon under the 250 mph safety limit
 - Belt drive isolates the motor from impact shock on the weapon shaft, unlike a direct drive

<b>Parametric Transmission Model</b>
 - Built the transmission in Onshape around a variable table, so changing the reduction ratio automatically re-sizes the input pulley, groove geometry, and belt length
 - The output pulley was purchased with a fixed 30 mm pitch, so the input pulley and center distance were driven from it

<b>Custom Pulley Mounting</b>
 - Designed a custom mounting solution for the input pulley on the weapon motor, since no off-the-shelf pulley fit our motor and belt combination
 - Parametric CAD only gives a nominal belt length, so I printed a test rig to measure the real operating tension and lock in the true center distance

<b>Armor and Frame</b>
 - Sloped outer armor deflects hits, with a carbon fiber top plate over the electronics bay
 - Bolted, separate frame pieces so damaged parts can be swapped quickly

<div style="margin-top: 10px; margin-bottom: 30px;">
{% include image-gallery.html images="cad-transmission.png, belt-variables.png" height="300" captions="Weapon transmission with the top plate removed|Variable table driving the belt and pulley geometry" %}
</div>

Improvising Without Our Weapon
---

Our custom weapon did not arrive in time for competition, so we ran a substitute weapon that was narrower than the one the transmission was designed around. To keep it centered and keep the belt and pulley in line, we filled the extra space on the weapon shaft with 3D-printed spacers.

<div style="margin-top: 10px; margin-bottom: 30px;">
{% include image-gallery.html images="top-down.jpg, assembled.jpg" height="380" captions="Top-down view with the substitute weapon and printed spacer|Final assembly on the workbench" %}
</div>

Maintenance Procedure
---

I established a 2-person preventive maintenance, servicing, and cross-check protocol that we ran between every match:

1. <b>Split the work by zone.</b> We partitioned the workbench into dedicated left-side and right-side zones so two people could work at once without running into each other.
2. <b>Cross-check before closing the bay.</b> We swapped sides and checked each other's fastener tightness, conductor insulation, and electronics packaging.
3. <b>Set wheel clearance against a datum.</b> To guarantee straight tracking and repeatable wheel-chassis clearance, I used the tips of the axle hubs as a flush physical datum on both sides rather than eyeballing the gap.
4. <b>Counter-hold the weapon shaft.</b> Since the weapon shaft spins freely when torqued from one end, one person held a hex key stationary while the other torqued the opposite end, so both sides tightened evenly.
5. <b>Check pulley-belt alignment</b> before the robot went back into the arena.

Results and Lessons
---

My proudest moment was seeing the successful spin-up and reliable operation of our weapon transmission, of which I was the principal designer.

One of the biggest lessons we took away from our competition was the need for stronger structural constraints and additional fastening points on the transmission, as we observed V-belt tension bending the input pulley mounting out of alignment with the weapon shaft.
