---
pageId: "S025"
title: "How to Digitize for Embroidery"
seoTitle: "How to Digitize for Embroidery: Logos, Images, Software"
description: "How to digitize for embroidery: pick auto or manual, prepare a logo or image, set stitches, underlay and compensation, save the file and fix test problems."
template: informational
contentType: "Informational Guide"
primaryKeyword: "how to digitize for embroidery"
dek: "What digitizing is, which route to take, and how to turn a logo or image into a stitch file that sews cleanly."
status: draft
publishAt: "2026-12-05"
updatedAt: "2026-12-05"
faq:
  - q: "How do I digitize a logo for embroidery?"
    a: "Start with a clean vector logo, simplify it to a few flat colors and set the finished size. Then turn each shape into a stitch object: fill for large areas, satin for narrow shapes and lettering, running stitch for thin lines. Preview, save in your machine's format, stitch a test on matching fabric and adjust."
  - q: "How do I digitize an image for embroidery?"
    a: "Simplify the image first and trace it into clean shapes, because thread cannot copy gradients or fine lines. Software can auto-digitize simple images, and photo-style tools exist for pictures, but expect to edit the result. Stitch a test and refine until it sews cleanly."
  - q: "Can I digitize embroidery designs for free?"
    a: "Yes. Ink/Stitch is open-source software built on the free Inkscape drawing program and writes many machine formats. It has a learning curve. Paid programs usually offer more guided auto-digitizing, and many offer a free trial, so try one before you decide."
  - q: "Does auto-digitizing work well enough?"
    a: "For clean artwork with simple shapes and few colors, it can give a usable starting point. Software makers say results may need refinement, and detailed logos or small text usually need hand editing. Treat auto-digitizing as a first draft, not a finished file."
  - q: "What file format should I save an embroidery design in?"
    a: "Use the format your machine reads. PES is common on Brother and Baby Lock, JEF on Janome and VP3 on Pfaff and Husqvarna Viking. DST is widely accepted. Check your manual, and keep the editable working file as well as the machine file."
  - q: "Why does my digitized design pucker or look stiff?"
    a: "Puckering usually comes from hooping or stabilizer before the file itself. Check hoop tension first, then stabilizer weight. Stiffness usually means stitches are packed too densely or layered too many times. Test on the same fabric and stabilizer, and change one setting at a time."
---

To digitize for embroidery, you convert a picture into a stitch file: a list of instructions telling the machine where to put each stitch, which kind of stitch to use, and when to change thread color. You do it in embroidery software, either by letting the program trace the artwork for you or by drawing each shape and choosing its stitches yourself. Done well, the result sews as cleanly as the picture looks. Done badly, the same picture comes out puckered, stiff or unreadable.

That last point is the heart of this guide. A logo on a screen is made of colored pixels or smooth outlines. A machine has only a needle, thread and a hoop. Digitizing is the translation between the two, and like any translation it takes decisions: which areas become solid fills, which become narrow columns, which lines get dropped because thread cannot draw them. Wikipedia describes the exported design file as one that mostly holds commands for the machine <Cite id="C0503" />, which is a useful way to think about it. You are not saving a picture. You are writing the instructions for a stitch-out.

This page is for home embroiderers who have a machine (or are about to buy one) and want to know how to digitize a logo for embroidery, how to digitize an image for embroidery, or how to turn their own drawing into a design. It assumes no software skill. It covers the three routes you can take, the handful of settings that decide quality, how to prepare artwork, how to save the file, and how to test and fix a design that does not sew well. It does not cover choosing stabilizer or hooping in depth, because our [how to start embroidery](/how-to-start-embroidery/) guide does that.

A word on where this comes from. This guide is research-based. We have not digitized or stitched anything ourselves for it, and we do not claim to have tested any software. The facts come from the software makers' own documentation, a university guide, a university wiki and a reference work, and each specific figure links to a citation. If you want to see how we work, read [how we review](/how-we-review/).

## What digitizing actually involves

A stitch file is more than outlines. For every part of the design, it records the type of stitch, the direction the stitches run, how closely they are packed, and where the needle goes next. Wikipedia lists the basic stitch types a design is built from: running stitch for outlines and travel paths, satin stitch for narrow, dense decorative elements and lettering, tatami (fill) stitch for larger areas, plus connector stitches that join distant parts and lock stitches that secure the thread at the start and end of sections <Cite id="C0617" />.

So a digitizer, whether a person or a program, is making these choices for every piece of the picture:

- **What kind of stitch** covers each shape.
- **Which direction** the stitches run, which changes how light reflects off them.
- **How the thread is supported underneath**, so that stitches sit on top of fabric instead of sinking into it.
- **How the shape is adjusted** so it comes out the right size and proportion after the thread pulls on the fabric.
- **In what order** the shapes are sewn, which decides how many thread changes there are and whether outlines line up with fills.
- **Where the thread is cut or carried**, which decides how much trimming you do by hand.

Wikipedia adds one caution that sets expectations honestly: creating a stitchable design file can take hours, and the software can be costly <Cite id="C0618" />. Plan for a learning period. Your first logo will not be your best one.

### Digitizing is not the same as using a built-in or purchased design

Most home machines come with built-in designs, and plenty of sites sell ready-made files. Using those needs no digitizing. You digitize when the design does not exist yet: a family crest, a business logo, a child's drawing, a pet's face, a lettering style you have not seen. If you only want monograms and stock designs, you may never need this skill, and that is a fine place to stay. Brother, for instance, sells its PE-DESIGN 11 digitizing software as a separate product from its machines, with a free trial offered <Cite id="C0219" />, so the software is clearly an optional second purchase.

### Digitizing versus creating a pattern

The two phrases overlap in search results, so here is the line we draw. Creating a pattern is the design side: deciding what the finished embroidery should look like and drawing or choosing the artwork. Digitizing is the technical side: turning finished artwork into a stitch file. A guide on creating an embroidery pattern is planned for this site; until then, bring any artwork you like and this page will tell you what to do with it.

## Three ways to get a logo digitized, and how to choose

Before you open any program, decide which route suits the job. There are three, and many people use more than one.

### Route 1: Let the software auto-digitize it

Auto-digitizing means the program analyzes a picture and creates the stitch objects for you, often with one click. Hatch, the Wilcom-built program aimed at home users, describes its one-click version as suited to clean artwork with simple shapes and a few colors, and says plainly that auto-digitizing favors speed over object-by-object control, so results may need refinement <Cite id="C0636" />. That honest description matches what most independent guides say.

Auto-digitizing is a good fit when:

- The artwork is simple: flat colors, bold shapes, no gradients, no tiny text.
- The design is for your own use, where a small flaw does not matter.
- You want a starting point to edit, not a finished file.

It is a poor fit when the artwork has fine detail, small lettering, shading, or a photograph. EduTechWiki, a university wiki, puts it bluntly after working through examples: unedited auto-digitized results tend to have too much detail, a weak visual design and stiffness from overlapping layers <Cite id="C0641" />.

### Route 2: Digitize it by hand

Manual digitizing means you draw or select each shape and choose its stitch type, direction and settings. It is slower, and it is where you learn why designs work. It suits detailed logos, small text, any design you will stitch repeatedly, and any design where the outline and fill must line up.

You do not have to choose between auto and manual. Hatch notes that after auto-digitizing you can still change an object's stitch type, density and angle, reorder the sequence and reassign thread colors <Cite id="C0637" />. A common and sensible workflow is to auto-digitize first, then repair the objects that came out badly.

### Route 3: Pay a digitizer

Professional digitizers (individuals and companies) turn artwork into stitch files for a fee. This makes sense when the logo is complex, when it must look right on something valuable, or when you sell embroidery and your time is better spent stitching. We cannot give fees here, because we did not verify any, and prices vary by stitch count and job. If you hire someone, ask for the file in your machine's format and ask what size and fabric it was digitized for, because a design is built for a size and a fabric type. We cover the business side in our [embroidery machines for small business](/embroidery-machine-for-small-business/) guide.

### A quick way to decide

| Your artwork | Best first route |
|---|---|
| Simple shapes, two or three colors, no small text | Auto-digitize, then check and edit |
| Logo with small lettering | Manual, or auto then heavy editing |
| Hand drawing or scanned sketch | Trace to clean shapes first, then digitize |
| Photograph | Photo-stitch tools or an outside digitizer; expect a different look |
| Business logo you will stitch many times | Manual, or pay a digitizer, then test carefully |
| Something you want done this evening | Auto-digitize and accept imperfection |

## The software you can use

There is no single correct program. What matters is that it can create stitch objects, preview the stitching and save in your machine's format. Here are the options we can describe from the makers' own pages.

**Ink/Stitch (free).** Ink/Stitch describes itself as an open-source machine embroidery design platform based on Inkscape <Cite id="C0633" />. Inkscape is a free drawing program, so you work with vector shapes (explained below). It writes many machine formats, including DST, EXP, JEF, PEC, PES, VP3 and XXX <Cite id="C0634" />. The trade-off is a learning curve and a more technical feel than commercial programs. For someone who is patient and wants to spend nothing, it is a real option.

**Hatch Embroidery.** Wikipedia says Wilcom released Hatch Embroidery in 2016 for hobbyists and small businesses <Cite id="C0619" />. Its auto-digitizing and click-to-fill tools are aimed at people new to the craft. Hatch also lists photo-style stitching tools separate from its logo tools <Cite id="C0638" />. Hatch says its free trial is Windows 11 only <Cite id="C0644" />, which matters if you use a Mac; check the current requirements on the maker's page before you start.

**Brother PE-DESIGN 11.** Brother lists Photostitch with an Auto Punch wizard, a feature that groups areas sharing one color so they stitch together, and a free trial <Cite id="C0643" />. If you own a Brother or Baby Lock machine, it is worth reading about, though it is a separate purchase from the machine <Cite id="C0219" />.

**Other makers' software.** Bernina, Janome, Pfaff, Husqvarna Viking and Wilcom all publish digitizing programs. A University of Illinois tutorial walks through the auto-digitize steps in Bernina's software, for example <Cite id="C0640" />. We did not verify the price or feature list of these, so check the maker's own US page, and use a free trial first if one is offered.

Software exists at every price, but be wary of paying for features you will not use in your first year. Auto-digitize, editing a stitch type, and preview cover most home needs.

### Do you need to match your software to your machine?

Not strictly. The software must be able to save in a format your machine reads, which we cover in the file format section below. But buying a program from your machine's maker often means the settings screens match your machine's hoop sizes and thread charts.

## How to digitize a logo for embroidery, step by step

The sequence below works in any program, though the button names differ. Ink/Stitch lays out its own workflow in the same order: get vector artwork, set stitch types and settings, plan the stitch order, preview, save the embroidery file along with an editable copy, sew a test, then refine over several rounds <Cite id="C0629" />. We follow that order and add the reasons.

<Steps>
<Step title="Start from the cleanest artwork you can get">
Ask for the logo as a vector file (formats such as SVG, EPS or AI). A vector is made of smooth outlines, so a program can read exact shapes. A bitmap, such as a JPEG or PNG, is a grid of colored dots, and the software has to guess where the edges are. EduTechWiki says vectors are much easier to digitize and that bitmaps must be vectorized first <Cite id="C0641" />. If a customer or a company sends only a small JPEG, ask again before you start.
</Step>
<Step title="Simplify before you do anything else">
Embroidery is low resolution compared with print. Thread cannot draw a hairline, a gradient or a drop shadow. The University of Illinois tutorial warns that many tiny color areas create many small stitch segments, each needing knots, which can cause bunching, thread breaks and needle breaks, and it advises simplifying the artwork or reducing the number of colors <Cite id="C0639" />. Reduce the logo to a few flat colors, remove shadows and glows, and decide what to drop.
</Step>
<Step title="Set the size you want to stitch">
Resize the artwork to the finished size before you digitize, not after. Stitch settings that look right at one size can fail at another, which is why a design is built for a size. Make sure it fits the hoop you will use; Wikipedia says to confirm the design fits the hoop before stitching <Cite id="C0503" />.
</Step>
<Step title="Turn shapes into stitch objects">
For each color area, choose a stitch type. Large areas get fill; narrow areas and lettering get satin; thin lines get a running stitch. The next section explains how to decide. If you are auto-digitizing, the program makes these choices, and your job is to review them. Some programs ask you to assign each color a role. In the Bernina tutorial, for example, each color is set to fill for large shapes, detail for line work and small text, or omit for things such as a white background <Cite id="C0640" />.
</Step>
<Step title="Add underlay and compensation">
Underlay is a base layer of stitches that sits beneath the visible stitching, and compensation widens shapes to offset the pull of the thread. Most programs add both automatically, and the defaults are a reasonable start. Later sections explain what to adjust.
</Step>
<Step title="Put the objects in a sensible stitch order">
The order of objects is the order of stitching. Plan it so fills go down before the outlines and details that sit on top, and so the machine moves as little as possible between objects. EduTechWiki notes that the last object in the stacking order is stitched last <Cite id="C0642" />.
</Step>
<Step title="Preview the stitching">
Use the program's stitch simulator or preview to watch the design sew out on screen. Look for long jumps across empty space, areas packed too thickly, and gaps where shapes should meet.
</Step>
<Step title="Save in your machine's format, and keep your editable copy">
Ink/Stitch says many machines accept DST and some Brother models work better with PES, and that you should keep the editable SVG so you can reopen and adjust the design later <Cite id="C0631" />. Always keep the original working file, because you will want to change it after the test.
</Step>
<Step title="Stitch a test on matching fabric and stabilizer">
Do not skip this. A design that looks perfect on screen can pucker on cotton knit. The test is covered in detail below.
</Step>
<Step title="Adjust and repeat">
Ink/Stitch describes the last stage as optimizing over several iterations <Cite id="C0629" />. Expect two or three rounds for a logo you care about.
</Step>
</Steps>

<Callout type="tip">
Do your first digitizing on something forgiving: one flat shape, one color, a fill with a simple satin outline. A square with a letter inside teaches more than a detailed crest, and it fails in ways you can read.
</Callout>

If you want a rough idea of how many stitches and how much time a design will take, try the <Tool name="stitch-count-estimator" /> once you have a size and density in mind.

## Choosing the right stitch for each part of the design

If you learn one skill in digitizing, make it this: match the stitch type to the shape. Most bad designs are the right stitch used in the wrong place.

### Fill stitch (tatami) for areas

A fill covers a shape with back-and-forth rows of stitches. Ink/Stitch's documentation says a fill needs a closed shape, allows holes, and is controlled by three main settings: the maximum stitch length, the angle of the rows, and the spacing between rows <Cite id="C0626" />. Think of it like mowing a lawn in stripes. The angle is the direction you mow, and the spacing is how close the stripes sit.

Why the angle matters: stitches catch light differently depending on their direction. Two neighboring shapes of the same color can look different if their rows run at different angles. Designers use that on purpose to separate areas without changing color.

Why the spacing matters: rows too far apart let fabric show through, and rows too close together stack up thread, stiffen the design and can break needles. This is what people mean by density. Ink/Stitch's test advice says stitches packed too tightly usually mean density is set too high, while gaps suggest the fabric is distorting <Cite id="C0632" />.

### Satin stitch for narrow shapes and lettering

A satin stitch zig-zags back and forth across a narrow shape, laying long smooth threads side by side. Wikipedia says it suits narrow, dense decorative elements and lettering <Cite id="C0617" />. Ink/Stitch builds satin columns by sewing zig-zags between two roughly parallel lines, called rails, and the distance between the rails sets the column's thickness <Cite id="C0624" />.

Satin has limits at both ends of the width scale:

- **Too narrow.** Ink/Stitch says satin columns 1 mm wide or less are difficult to manage <Cite id="C0627" />. The thread cannot sit cleanly.
- **Too wide.** A very wide satin makes long loose threads that can snag. For large areas, switch to fill. For very large lettering, Ink/Stitch notes that a fill for the inside with a satin border around the edge often works better <Cite id="C0628" />.

### Running stitch for lines and travel

A running stitch is a single line of stitches, like hand-sewn straight stitching. Wikipedia says it is used for outlines and travel paths <Cite id="C0617" />. Use it for thin outlines and fine details, and sometimes for hidden travel between objects. Thin lines in a logo, such as a hairline border, usually become running stitches, and they stitch out thinner than the original artwork suggests.

### A simple rule of thumb

| Shape in the artwork | Usual stitch |
|---|---|
| Large solid area | Fill |
| Narrow band, border or stroke | Satin |
| Letter strokes of medium width | Satin |
| Very thin line | Running stitch |
| Very large letter | Fill inside, satin edge |
| Tiny dot or speck | Delete it |

### Combining stitches

Real designs mix all three. A shield might have a fill body, satin lettering and a running-stitch outline. Mixing is normal. What goes wrong is mixing carelessly, such as laying a dense satin border over a dense fill. EduTechWiki warns that after three or four dense layers the embroidery becomes stiff and may break the needle <Cite id="C0642" />. Where shapes overlap, let only one of them carry the heavy stitching.

## Underlay: the layer you never see

Underlay is a thin layer of stitches sewn first, under the visible stitches. It does three jobs: it anchors the fabric to the stabilizer, it lifts the top stitches so they do not sink into the weave, and it gives the edges of a shape a clean line.

Ink/Stitch describes three kinds for satin columns, which can be combined: center-walk (a running stitch down the middle and back), contour (a running stitch along the sides, set in from the edge) and zig-zag (a lower-density satin) <Cite id="C0624" />. For fills, its underlay is on by default and typically runs at 90 degrees to the top rows, with much wider spacing <Cite id="C0626" />. The pattern is the same: underlay crosses the direction of the top stitches, so the two layers brace each other.

When to add more: on stretchy or fluffy fabrics such as knits, fleece and towels, where top stitches would otherwise sink. When to reduce it: on thin, delicate fabrics, where heavy underlay shows through or causes puckering. The defaults are decent, so change them only after a test shows a reason.

## Pull and push compensation: why circles turn into ovals

This is the setting that separates designs that merely look fine on the screen from designs that look fine on fabric.

Thread under tension pulls stitches inward. Wilcom explains that this narrows satin columns and shapes, and that pull compensation adds extra width during digitizing so the stitched result looks right <Cite id="C0620" />. Wilcom also describes a push effect: stitches build up and push the fabric outward at the ends of columns, so satin columns often stitch out longer than digitized <Cite id="C0621" />. Without compensation, circles can become ovals, lettering baselines can drift and outlines can misalign <Cite id="C0622" />.

Ink/Stitch offers pull compensation either as a percentage of width or as a fixed amount in millimeters, and a separate push compensation that shortens a column at its start and end <Cite id="C0625" />. In its Bernina software, the University of Illinois tutorial recommends raising pull compensation from a default of 0.20 mm to 0.40 mm on most objects <Cite id="C0623" />. Treat that as one program's starting point, not a universal number.

Wilcom is clear that there is no universal formula. The amount depends on stitch type, fabric (knits need more), object size (larger shapes show more) and machine tension, so testing is essential <Cite id="C0622" />.

In practice, you will almost never type a compensation value on day one. You will notice, after the first test, that your satin letters look thin or that an outline no longer meets its fill. That is when you raise compensation a little and stitch again.

## Why small text is the hardest part of a logo

Small lettering is the most common reason a logo disappoints on fabric. It fails because the satin columns that form each stroke become very narrow, and, as noted above, Ink/Stitch says satin columns 1 mm wide or less are difficult to manage <Cite id="C0627" />. It also advises block capitals over lowercase for text under 4 mm tall <Cite id="C0627" />, because lowercase letters tend to lose clarity at that size.

Practical choices when your logo has small text:

1. **Make the text bigger** if the layout allows it. Often the simplest fix.
2. **Switch to a simple, bold, sans serif letterform.** Ink/Stitch says sans serif fonts are generally easier to stitch consistently, while script and cursive fonts need more adjustment and testing <Cite id="C0628" />.
3. **Use capitals** at small sizes.
4. **Add a topper** (a thin film on top of the fabric) on towels, fleece and other textured fabrics, so the letters sit above the pile. EduTechWiki notes that very small lettering needs a topping on most fabrics <Cite id="C0525" />.
5. **Drop the text** from the embroidered version and put it somewhere else, such as a printed label.

Say plainly to yourself, or to a customer, that a logo made for print may need a simplified embroidery version. That is normal practice, not a failure.

## How to digitize an image for embroidery

The word image covers four very different things, and each needs a different plan.

### A flat logo or clip art

This is the easiest case. Flat colors and bold shapes translate directly into fills and satin. Clean it up, reduce the colors, and digitize.

### A hand drawing or scanned sketch

Pencil and ink drawings are bitmaps with soft edges and uneven lines. Trace them into clean shapes first. Ink/Stitch's guidance for bitmaps is to simplify the image in a raster editor before tracing, trace it with a bitmap trace command, simplify the resulting paths, and then clean up tiny fragments <Cite id="C0630" />. The reason is that every speck in the artwork becomes a separate stitch object, and every object adds trims, knots and jumps.

When you trace, aim for confident shapes with thick enough lines. If you draw something yourself, draw it fatter and simpler than you think necessary, because embroidery cannot reproduce a fine pen line.

### A photograph

A photo has thousands of colors and soft gradients, and thread cannot reproduce that. Some programs include photo-style tools that use many thread colors or a single stylized texture. Hatch lists Color PhotoStitch, Reef PhotoStitch and PhotoFlash as digitizer-only photo tools <Cite id="C0638" />. Brother's PE-DESIGN 11 includes a Photostitch feature <Cite id="C0643" />. The results are an interpretation of the photo in thread, not a copy of it. Use a photo with strong contrast, simple background and a clear subject, and set your expectations to "stitched portrait", not "printed photograph".

If the photo matters, consider an outside digitizer. If it is just for fun, try the photo tool and see what you get.

### A scan of a vintage embroidery, a child's drawing, or a monogram

Treat these as a drawing: simplify and trace first. Keep the charm. Resist the urge to tidy a child's drawing so much that it loses what made it special.

### Remove the background

Whatever the source, decide what is background. The Bernina tutorial, for instance, assigns a color to omit so the white background is not stitched <Cite id="C0640" />. Stitching a background rectangle around a logo is one of the commonest beginner errors, and it wastes thread and makes the item stiff.

### Reduce the colors

Fewer colors means fewer thread changes. Hatch notes that reducing colors before digitizing cuts thread changes, which matters most on single-needle machines <Cite id="C0637" />. Home machines usually have one needle, and Wikipedia says you change thread colors yourself during a multi-color design <Cite id="C0220" />, so a six-color logo means five stops. Fewer colors also means fewer small stitch segments, which matters for the reason the University of Illinois tutorial gives <Cite id="C0639" />. If you have a thread color converter handy, the <Tool name="thread-color-converter" /> can help match the artwork's colors to thread you own.

### Vector or bitmap: which do you really need?

You can digitize from either, but vectors give the software exact shapes to work with <Cite id="C0641" />. In the Bernina tutorial the program accepts EPS for vector art and JPEG for raster images <Cite id="C0640" />, so you are not blocked without a vector. You are just doing more cleanup.

## Stitch order, color changes and trims

### Stitch order

The sequence is part of the design. A good order has these features:

- **Big background shapes first, details last.** Shapes stitched later sit on top. If a fill is sewn after its outline, the fill can cover the outline's edge.
- **Few jumps.** Moving from one distant object to another creates long threads that you must trim by hand or that the machine trims.
- **Same-color objects together.** On a one-needle machine, every color change means stopping and re-threading. A feature such as Brother's Intelligent Color Sort groups areas sharing one color for this reason <Cite id="C0643" />.
- **Fills before satin borders, satin borders before small text.**

### Jump stitches and trims

A jump stitch is a stretch of thread carried from one part of the design to another without sewing into the fabric. Ink/Stitch explains that a trim command cuts the thread after an object, mainly to prevent long jump stitches and spare you trimming by hand, but that not all home machines can trim within a color block <Cite id="C0635" />. It also advises minimizing cuts and improving the routing first <Cite id="C0635" />. For a home user: if your machine does not trim, plan the order so jumps are short and land where the next stitches will cover them, and keep a pair of small scissors by the machine.

### Lock stitches

Lock stitches are tiny stitches that tie off the thread at the start and end of a section so it does not unravel <Cite id="C0617" />. Programs add them for you. Too many of them, on a design with many tiny objects, make a lump. Another reason to delete tiny specks.

## Saving the file: formats and compatibility

Each machine brand reads certain formats. Wikipedia lists PES for Brother and Baby Lock, DST for Tajima, Brother and others, JEF for Janome and VP3 for Pfaff and Husqvarna Viking, and says the list is incomplete <Cite id="C0502" />. Ink/Stitch says many machines accept DST and that some Brother models work better with PES <Cite id="C0631" />. Check the format notes for your machine and your program before you rely on any of them.

Points to remember:

1. **Check your machine's manual** for the formats it reads, and how it receives files (USB, wireless or card). Our [how to start embroidery](/how-to-start-embroidery/) guide notes that some newer machines take designs wirelessly and lack a USB port.
2. **Save two files.** One is the machine format. The other is the editable working file your software uses. Ink/Stitch recommends keeping an SVG copy so you can reopen and adjust the design later <Cite id="C0631" />.
3. **Test the file on the machine** before you assume the format is fine.
4. **Convert with care.** Converting from one machine format to another can lose information, such as the stitch types, because the formats are mostly machine commands <Cite id="C0503" />. Convert back to editable form only if your software supports it, and keep the original.

## A checklist before you save the file

Run through this list on every design, in this order. It takes five minutes and saves a wasted stitch-out.

1. **Is the artwork simple enough?** A few flat colors, no gradients, no tiny specks. If not, simplify it first <Cite id="C0639" />.
2. **Is the background removed?** Nothing stitches that you did not mean to stitch <Cite id="C0640" />.
3. **Is each shape the right stitch?** Fill for areas, satin for narrow shapes, running stitch for fine lines <Cite id="C0617" />.
4. **Are narrow shapes wide enough?** Any satin column near the 1 mm limit is a risk <Cite id="C0627" />.
5. **Is small text readable?** Capitals, bold, bigger, or dropped <Cite id="C0627" />.
6. **Is anything stacked too thickly?** Look for places where three or four dense layers overlap <Cite id="C0642" />.
7. **Is the order sensible?** Backgrounds first, details last, and as few jumps as you can manage <Cite id="C0635" />.
8. **Does it fit the hoop at the size you want?** <Cite id="C0503" />
9. **Is it saved in the right format, plus an editable copy?** <Cite id="C0631" />
10. **Do you have a scrap of the real fabric and stabilizer ready for the test?** <Cite id="C0632" />

### Free software, paid software or a digitizer: a plain comparison

The honest trade-off is time against money, and neither is free. Free software such as Ink/Stitch costs nothing to buy but asks for patience, and you will probably spend more hours learning it <Cite id="C0633" />. Paid programs from the machine makers tend to guide you more, with wizards and one-click tools such as the auto-digitize and click-to-fill tools Hatch lists <Cite id="C0636" />, but they cost money and sometimes have platform limits <Cite id="C0644" />. A professional digitizer costs per job but needs no learning at all.

A sensible path for a home embroiderer who wants to try: use a free trial or free software for a few simple designs, find out whether you enjoy it, and only then spend money. If you discover you only need one logo digitized once, hiring it out may be cheaper than any software.

### Thinking about the thread, too

Digitizing assigns thread colors, but the thread itself matters. Thread choice is covered in a separate guide that is planned for this site, and your machine's maker will recommend a type for the top thread and one for the bobbin. The key point for digitizing is that the colors on screen are only a guide. A thread chart on a screen never matches the spool exactly, so check colors against the real thread before you stitch.

### What to keep, and how to organize it

Over a few months you will build a small library of designs. Keep a folder for each: the original artwork, the editable working file, the machine file, and a note of the fabric, stabilizer, needle and thread used for the best test. A photo of the finished stitch-out is worth adding. Name files so you can tell versions apart, such as a design name followed by a version number. When a customer or family member asks for the same logo on a new item, those notes save you starting over.

Do not overwrite the previous version when you change a setting. If a change makes things worse, you want to be able to go back. This is the same one-change-at-a-time habit as in the testing section below.

## Test, read the result, and fix it

A test stitch-out is not an optional extra. It is the second half of digitizing. Ink/Stitch's advice is to prepare a test fabric that closely matches the final material, with the same stabilizer, and to use a similar knit when the real item is a T-shirt <Cite id="C0632" />.

### How to read a test

Look at the front and the back, in this order:

1. **Do shapes line up?** Gaps between a fill and its outline point to fabric pulling (compensation or stabilizer) <Cite id="C0509" />.
2. **Is the fabric flat?** Puckering points first to hoop tension, then to heavier stabilizer, and only last to machine tension <Cite id="C0516" />.
3. **Is it stiff?** Too many dense layers, or density set too high <Cite id="C0632" /> <Cite id="C0642" />.
4. **Are small letters readable?** If not, see the text section above.
5. **Is the back clean?** Run a test stitch and check the wrong side for loops <Cite id="C0508" />.

### A troubleshooting table

| What you see | Likely cause | What to try |
|---|---|---|
| Gap between fill and outline | Pull not compensated, or fabric shifting | Raise pull compensation a little; check stabilizer and hooping <Cite id="C0509" /> |
| Circles look like ovals | No pull compensation | Add compensation <Cite id="C0622" /> |
| Satin columns stitch longer than drawn | Push effect | Shorten the column ends with push compensation <Cite id="C0625" /> |
| Puckered fabric | Hoop tension, light stabilizer | Check hooping first, then stabilizer, tension last <Cite id="C0516" /> |
| Stiff, heavy patch | Density too high, stacked layers | Open up row spacing; remove overlapped layers <Cite id="C0632" /> <Cite id="C0642" /> |
| Muddy small text | Satin too narrow | Enlarge, use capitals, add a topper <Cite id="C0627" /> |
| Broken thread or needle | Dense stacked areas, worn needle | Reduce layers; change the needle <Cite id="C0517" /> |
| Long thread tails between objects | Too many jumps | Re-order the objects; add trims if the machine supports it <Cite id="C0635" /> |

Not every symptom comes from the digitizing. A dull or gummed needle causes skipped stitches <Cite id="C0517" />, and a wrong needle for the fabric causes trouble too; Brother's default for embroidery is a 75/11 needle, and it suggests a ballpoint for short stitches such as small letters <Cite id="C0521" />. A fresh pack of embroidery needles is a cheap thing to rule out first, such as <AffiliateLink query="embroidery machine needles 75/11 ballpoint">a pack of 75/11 ballpoint embroidery needles</AffiliateLink>.

### Change one thing at a time

Change one setting, stitch again, compare. If you change density, compensation and underlay together, you will not know which one fixed the problem. Write the changes in a notebook next to the fabric you used. This is the same habit our [how to start embroidery](/how-to-start-embroidery/) guide recommends for hooping and stabilizer.

### Stabilizer is half the design

A stitch file cannot fix a poor foundation. OESD says stabilizer keeps fabric from moving, puckering or stretching, and that too little can cause puckers, holes and gaps between fills and outlines <Cite id="C0509" />. It adds that the choice depends on fabric weight and type, design density, whether the item can be hooped and the finish wanted, and that heavier fabric and denser designs need heavier stabilizer <Cite id="C0510" />. So the best test is on the same stabilizer you will use. For tear-away on a non-stretch woven, OESD says to remove it one layer at a time from the outside of the design, supporting the stitches with the other hand <Cite id="C0512" />. If you work with delicate or sheer items, see our [water soluble stabilizer guide](/water-soluble-stabiliser-for-embroidery/).

### One design, many fabrics

A stitch file is built for a fabric type. A design digitized for a stable cotton tote may pucker on a knit shirt and sink into a towel. Wilcom notes that knits need more compensation <Cite id="C0622" />. If you plan to stitch the same logo on caps, polos and bags, expect to keep a separate version for each, or at least adjust the settings. If caps are part of your plan, our [embroidery machines for hats](/embroidery-machine-for-hats/) guide looks at the machines.

## Worked examples

These examples show the thinking, not measured results. We did not stitch them.

### Example 1: a simple club badge

Artwork: a circle with a name in capitals, two colors, no gradient, supplied as a vector.

Plan: fill the circle body, give it a satin border, and make the lettering satin because the strokes are narrow. Check that the letter strokes are wider than the 1 mm satin limit <Cite id="C0627" />. Put the body fill first and the lettering last. Add a small amount of pull compensation to the circle border so it does not stitch out oval <Cite id="C0622" />. Test on the fabric it is intended for. Likely first-test fix: letters slightly thin, so raise compensation.

### Example 2: a small-business logo with a tagline

Artwork: an emblem plus a line of small lowercase text under it.

Problem: the tagline is under the height where Ink/Stitch suggests block capitals <Cite id="C0627" />. Options: enlarge the tagline, switch to capitals, or drop it from the embroidered version. The emblem digitizes normally. This is a typical case where a printed logo becomes a simplified embroidery logo. If you sell embroidered items, our <Tool name="embroidery-pricing-calculator" /> can help you price the job, and the cost of digitizing belongs in that price.

### Example 3: a child's drawing

Artwork: a crayon sun and house, scanned.

Plan: trace into clean shapes in a vector program, keep the wobbly charm, reduce to four colors, and delete the paper texture. Stitch with fill for solid areas and running stitch for the thin lines. Reduce the colors so the one-needle machine needs fewer stops <Cite id="C0637" />.

## Common mistakes and misconceptions

- **Believing auto-digitize is always enough.** It can be a good start for clean artwork, but the makers themselves say results may need refinement <Cite id="C0636" />.
- **Believing higher resolution means a better stitch.** Embroidery is low resolution; extra detail makes more small segments and more trouble <Cite id="C0639" />.
- **Digitizing at the wrong size.** Design for the size you will stitch, and fit the hoop <Cite id="C0503" />.
- **Stitching the background.** Omit it <Cite id="C0640" />.
- **Using satin everywhere.** Satin is for narrow shapes; switch to fill for large areas <Cite id="C0628" />.
- **Piling layers.** Three or four dense layers can stiffen the design and break needles <Cite id="C0642" />.
- **Skipping the test.** Everything on screen is a guess until thread meets fabric <Cite id="C0632" />.
- **Blaming the file for every fault.** Needles, stabilizer and hooping come first <Cite id="C0516" />.
- **Selling designs or logos you do not own.** A company logo belongs to the company. Get permission before you digitize and sell something with someone else's mark on it.

## How long does it take?

Plan on hours for your first design, as Wikipedia says creating a stitchable file can take hours <Cite id="C0618" />. A simple one-color shape can be quicker. A complex logo, done by hand, can take far longer, and each test stitch-out adds time. Skill speeds it up, but testing never disappears.

## What this means for choosing a machine

Digitizing is software and fabric work. Most of what matters sits on your computer, not in the machine. Even so, a few machine details affect your digitizing:

- **Formats and file transfer.** Check which formats your machine reads, and how files reach it <Cite id="C0502" />.
- **Hoop size.** The design must fit the hoop <Cite id="C0503" />. Digitize for the hoop you own.
- **Single or multi-needle.** Home machines usually have one needle, so fewer colors help <Cite id="C0220" />.
- **Trimming.** Not all home machines trim within a color block <Cite id="C0635" />.
- **Software included.** Some makers bundle or sell matching software, as with Brother's separate PE-DESIGN 11 <Cite id="C0219" />.

If you are buying, start with our [embroidery machines for beginners](/embroidery-machine-for-beginners/) guide or the wider [best embroidery machines for home use](/best-embroidery-machine/). If cost is the question, [how much an embroidery machine costs](/how-much-is-an-embroidery-machine/) covers the range. You do not need to decide on digitizing software before you buy a machine, and many people stitch purchased designs for a long time first.

## Where to go next

If you are new to the craft, read [how to start embroidery](/how-to-start-embroidery/) for hooping, stabilizer and needles. If you plan to sell your work, our [embroidery machines for small business](/embroidery-machine-for-small-business/) guide covers the next step. Browse the [embroidery machines hub](/embroidery-machines/) for every guide in this section.

## How this article was researched

This guide is research-based. We have not used, owned or tested any embroidery machine or digitizing software, and nothing here comes from our own stitching or our own photographs. Facts come from software makers' documentation (Ink/Stitch, Hatch, Wilcom, Brother), a university tutorial (University of Illinois), a university wiki (EduTechWiki), OESD's stabilizer guide and Wikipedia. Software settings differ between programs, so treat named numbers as examples and check your own program's help. Software prices and feature lists change, and we did not verify any, so none are given. See [how we review](/how-we-review/) for our general method.

