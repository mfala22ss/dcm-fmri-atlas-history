# A history of fMRI, brain atlases and dynamic causal modelling, 1890 to 2025

How did brain imaging go from measuring blood to asking which region drives which? Four histories, told together: the signal, the software, the atlases and the model.

**In one line: a spectral DCM result rests on choices made in four separate histories, and several of its defaults are habits, not tested optima.** This is exploratory work and has not been peer reviewed. The sources, text and code are all public, so anyone can check or repeat it.

## [Open the live presentation](https://mfala22ss.github.io/dcm-fmri-atlas-history/)

[![Title slide: From blood flow to brain networks](slides/01-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/)

It runs in the browser. Use the arrow keys to move, N for notes, F for full screen. Also available: the [slides as a PDF](docs/history-in-four-strands.pdf) and the [full written history](history/dcm-fmri-atlas-history.pdf) with 226 references.

> **Please cite this work.** If you use the code, figures or text, or if an idea here inspired your own work, cite:
>
> Alenezi, M. (2026). *A history of fMRI, brain atlases and dynamic causal modelling, 1890 to 2025*. GitHub. https://github.com/mfala22ss/dcm-fmri-atlas-history
>
> Forms for LaTeX (BibTeX, biblatex), APA, MLA, Chicago, Harvard, IEEE, Vancouver and RIS are ready to copy at the end of [LICENSE](LICENSE). What the licences require is set out under [Licence](#7-licence-and-citation).

## Contents

1. [Introduction](#1-introduction)
2. [Question](#2-question)
3. [Results in brief](#3-results-in-brief)
4. [The study in full](#4-the-study-in-full): [methods](#41-methods), [the signal](#42-the-signal), [the software](#43-the-software), [the atlases](#44-the-atlases), [the model](#45-the-model), [all four together](#46-all-four-together), [discussion](#47-discussion), [limits](#48-limits)
5. [Every file, explained](#5-every-file-explained)
6. [Replicate it](#6-replicate-it)
7. [Licence and citation](#7-licence-and-citation)
8. [References](#8-references)

---

# 1. Introduction

**Functional MRI (fMRI)** does not record neurons. It records a change in the blood around them. Software cleans that signal, an atlas says where in the brain it came from, and a model tries to explain it. **Dynamic causal modelling (DCM)** is one such model: it estimates which brain region drives which. **Spectral DCM** is the version made for a brain at rest.

Each of these parts has its own history, its own founders and its own habits. They are usually told separately.

## Why this question

**Old choices sit inside new results.** A study today may use a region size from a 2003 paper, coordinates from one person's scan, and a template averaged from 152 people. Each choice was sensible where it began. Knowing where it began shows whether it still fits.

**The parts depend on each other.** Choosing a template looks like a matter of maps, but it is also a processing step, and it moves the region the model listens to. That is easy to miss when each history is read alone.

#### Slide 1. From blood flow to brain networks

[![Slide 1: From blood flow to brain networks](slides/01-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#1.1)

This is how brain imaging went from measuring blood to asking which region drives which. Four histories run side by side and meet in one kind of analysis: the signal, the software, the atlases and the model. The brain is SPM's own template surface. The DOI of every paper named was checked on Crossref.

#### Slide 2. Four histories meet in one analysis

[![Slide 2: Four histories meet in one analysis](slides/02-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#2.1)

The signal explains why an MRI image changes when neurons fire. The software turns raw scans into clean signals from each region. The atlases supply a shared coordinate space and names for places. The model, dynamic causal modelling, estimates directed influence. They are not independent: choosing a template, an atlas decision, is also a processing decision, and it moves the region the model listens to.

# 2. Question

> Where did each part of a spectral DCM study come from, who made it, and which of today's defaults were tested rather than inherited?

This is a narrative history, so there is no statistical hypothesis to test. It was guided by one expectation: that the four histories run separately at first and come to depend on each other after DCM appears in 2003.

# 3. Results in brief

**Background.** A spectral DCM study combines an MRI signal, processing software, an atlas and a model. **Method.** A dated history of all four, from papers whose DOIs were checked on Crossref, plus the SPM source code, manual and release notes. **Findings:**

- **The signal exists because of a mismatch.** In 1986 Fox and Raichle found that blood flow rose by about 29 percent with stimulation, and oxygen use by only about 5 percent.
- **Human fMRI arrived quickly.** It took nineteen months from the naming of BOLD contrast in rodents (December 1990) to Ogawa's human paper (July 1992).
- **Clean data came late.** Three groups showed in 2012 that small head movements create false connectivity, nine years after DCM.
- **Maps disagree.** Talairach and MNI coordinates can differ by more than a centimetre in some areas at the front of the brain, and six common atlases divide the brain into 68 to 360 pieces.
- **DCM was assembled from earlier parts.** Its connectivity idea, blood-flow model and fitting method were all published before 2003.
- **Some defaults are habits.** The 8 mm region goes back to the first DCM paper, which also used 4 mm. No source checked here shows that 8 mm suits a small nucleus.

**Conclusion.** The expectation fits the record: the histories run apart until about 1990 and depend on each other after 2003. Few of the studies found here test how repeatable spectral DCM is on real data.

| Strand | Its job in a study | Turning points |
|---|---|---|
| Signal | Explains why the image changes when neurons fire | 1936, 1986, 1990, 1995 |
| Software | Turns raw scans into clean signals from each region | 1991, 1994, 2000, 2012 |
| Atlases | Supply the coordinates and the names of places | 1909, 1988, 1993, 2016 |
| Model | Estimates directed influence between regions | 1994, 2003, 2013, 2016 |

# 4. The study in full

## 4.1 Methods

**Choice of sources.** Papers were chosen as milestones in each strand: first uses, widely used tools, and published criticism. This was not a systematic review. There was no registered protocol and no fixed search, so another author could choose differently.

**Checking the references.** Each DOI was looked up on Crossref, and a script compared the first author and year.

| Check | Records | Matched | Explained difference |
|---|---|---|---|
| 27 September 2026 | 233 | 230 | 3, faults in the Crossref records |
| 29 December 2026, repeated | 233 | 229 | the same 3, and one translated book listed under its editor |

The full text cites 226 of these. The presentation cites 102 papers and 6 web pages, listed in [section 8](#8-references).

**Checking the claims.** What a paper is said to show comes from its abstract, or from the full text where that is stated. The 2003 DCM paper was read in full, and Smith et al. (2011) for its treatment of DCM. Software dates come from SPM's own pages, release notes and source files. Statements that could not be checked are marked [UNVERIFIED] in the [full text](history/dcm-fmri-atlas-history.md).

**Pictures.** The 3D brain is SPM25's canonical cortex. Regions are placed at published coordinates. Drawings that show an idea instead of data are described as such.

The results below follow the presentation. Each picture opens the live version at that slide.

## 4.2 The signal

#### Slide 3. The signal

[![Slide 3: The signal](slides/03-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#3.1)

An MRI scanner cannot see neurons firing. What it can see is a change in the blood around them.

#### Slide 4, step 1. It starts with blood, a century before the scanner

[![Slide 4, step 1: It starts with blood, a century before the scanner](slides/04-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#4.1)

In 1890 Roy and Sherrington argued that the brain adjusts its own blood supply to its activity. In 1936 Pauling and Coryell showed that the magnetic behaviour of haemoglobin depends on whether it carries oxygen. That is the physical basis of fMRI. Ten years later two groups demonstrated nuclear magnetic resonance independently.

#### Slide 4, step 2. Then came images, and speed

[![Slide 4, step 2: Then came images, and speed](slides/04-2.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#4.2)

In 1973 Lauterbur published the first magnetic resonance image, and in 1977 Mansfield described echo-planar imaging, the fast method nearly all fMRI uses. Both shared the 2003 Nobel Prize. In 1982 Thulborn showed that the MR signal of blood changes with its oxygen, and in 1986 Fox and Raichle found the mismatch shown in the next picture.

*Sources: Roy & Sherrington, 1890; Pauling & Coryell, 1936; Bloch, 1946; Purcell et al., 1946; Lauterbur, 1973; Mansfield, 1977; Thulborn et al., 1982; Fox & Raichle, 1986.*

#### Slide 5. Active brain gets more blood than it needs

[![Slide 5: Active brain gets more blood than it needs](slides/05-2.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#5.1)

Fox and Raichle measured blood flow with PET while people were stimulated. Flow rose by about 29 percent. But oxygen use rose by only about 5 percent. The extra oxygen stays in the blood, less of the haemoglobin is without oxygen, and the MR signal goes up. Without this mismatch the BOLD signal would not be positive.

*Sources: Fox & Raichle, 1986; Ogawa et al., 1990a.*

#### Slide 6. Human fMRI arrived in nineteen months

[![Slide 6: Human fMRI arrived in nineteen months](slides/06-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#6.1)

From Ogawa naming BOLD contrast in rodents in December 1990 to his own human paper in July 1992 is nineteen months. In between, Kwong ran the first human BOLD experiment at Massachusetts General Hospital, and Belliveau published the first functional MR maps in people, using an injected contrast agent, in seven volunteers. The percentages here come from different methods and field strengths, so they should not be compared with one another.

*Sources: Ogawa et al., 1990a; Kwong, 2012; Belliveau et al., 1991; Kwong et al., 1992; Bandettini et al., 1992; Ogawa et al., 1992.*

#### Slide 7. A resting brain is not silent

[![Slide 7: A resting brain is not silent](slides/07-2.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#7.1)

In 1995 Bharat Biswal took 512 fast images while people rested. The motor cortex on the left and right rose and fell together, although nobody moved. That founded resting-state connectivity. In 2001 Raichle and colleagues described a default mode, a baseline of brain function, and in 2003 Greicius mapped it as a resting network. The four points are the default mode regions from the SPM manual's example, at their published coordinates, on a view from above.

*Sources: Biswal et al., 1995; Raichle et al., 2001; Greicius et al., 2003; SPM manual.*

#### Slide 8. Then the data became public

[![Slide 8, step 1: Then the data became public](slides/08-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#8.1)

In 2010 the 1000 Functional Connectomes project pooled resting scans from many sites. In 2013 came OpenfMRI and the Human Connectome Project, and by 2021 OpenNeuro held more than six hundred datasets.

[![Slide 8, step 2: Then the data became public](slides/08-2.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#8.2)

This is the UCLA study known as ds000030: 130 healthy people, 50 with schizophrenia, 49 with bipolar disorder and 43 with ADHD, shared openly in 2016.

*Sources: Biswal et al., 2010; Poldrack et al., 2013; Van Essen et al., 2013; Markiewicz et al., 2021; SPM manual; Poldrack et al., 2016.*

## 4.3 The software

#### Slide 9. The software

[![Slide 9: The software](slides/09-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#9.1)

Between the scanner and any conclusion sits a long chain of processing, and every choice in it changes the result.

#### Slide 10. SPM was rewritten at a sixth of its size

[![Slide 10: SPM was rewritten at a sixth of its size](slides/10-2.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#10.1)

SPM began around 1991. Karl Friston wrote it in MATLAB for PET studies at the MRC Cyclotron Unit at Hammersmith Hospital. It had 33,500 lines, and it was shared freely with other groups. For SPM94 he rewrote it completely, down to 5,700 lines, about a sixth. That year the general linear model paper set out the framework that SPM still uses.

*Sources: Ashburner, 2012; Friston et al., 1994.*

#### Slide 11. Ten releases in thirty-four years

[![Slide 11: Ten releases in thirty-four years](slides/11-2.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#11.1)

The name of each version roughly follows its year, from SPM91 to SPM25. SPM99 came out in January 2000. SPM12 stayed the newest version for more than ten years. SPM2 in 2003 brought Bayesian methods and dynamic causal modelling. SPM12, on 1 October 2014, was the first release with spectral DCM. The group tools followed in an update in June 2015.

*Sources: Ashburner, 2012; SPM software page; SPM12 release notes; SPM release history; Tierney et al., 2025.*

#### Slide 12. A raw scan holds far more than brain activity

[![Slide 12: A raw scan holds far more than brain activity](slides/12-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#12.1)

Head movement, heartbeat, breathing and distortion all change the image, and each got its own methods. RETROICOR in 2000 predicts the noise caused by each heartbeat and breath from recordings of the pulse and breathing, so it can be subtracted. CompCor in 2007 estimates noise from tissue that should hold no brain signal. fMRIPrep, published in 2019, joins the steps into one standard pipeline. This is a selection, not every tool.

*Sources: Friston et al., 1996; Jenkinson et al., 2002; Power et al., 2012; Pruim et al., 2015; Glover et al., 2000; Behzadi et al., 2007; Kasper et al., 2017; Jezzard & Balaban, 1995; Andersson et al., 2003; Jenkinson & Smith, 2001; Ashburner & Friston, 2005; Greve & Fischl, 2009; Cox, 1996; Smith et al., 2004; Whitfield-Gabrieli & Nieto-Castanon, 2012; Esteban et al., 2019.*

#### Slide 13. 2012: head movement was posing as connectivity

[![Slide 13: 2012: head movement was posing as connectivity](slides/13-2.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#13.1)

In 2012 three groups reported the same thing: small head movements create false patterns of connectivity. The three outlines are one brain in three slightly different positions. It matters most when groups are compared. If one group moves more, movement alone can make the groups look different. When the images are lined up, position is corrected, but the change in signal caused by movement remains, so it also has to be modelled.

*Sources: Power et al., 2012; Van Dijk et al., 2012; Satterthwaite et al., 2012.*

#### Slide 14. Then the field tested itself

[![Slide 14: Then the field tested itself](slides/14-3.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#14.1)

In 2016 Eklund and colleagues ran about three million random group comparisons, where nothing should be found. Common cluster-level statistics found something much too often. In 2020 seventy teams analysed the same dataset. No two workflows were identical, and conclusions varied. In 2022 Marek and colleagues showed that linking brain scans to behaviour across a population needs thousands of people. The median study had about 25.

*Sources: Eklund et al., 2016; Botvinik-Nezer et al., 2020; Marek et al., 2022.*

## 4.4 The atlases

#### Slide 15. The atlases

[![Slide 15: The atlases](slides/15-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#15.1)

A coordinate means nothing until you say whose brain it was measured in.

#### Slide 16, step 1. The map was drawn from cells first

[![Slide 16, step 1: The map was drawn from cells first](slides/16-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#16.1)

In 1909 Brodmann divided the cortex by how its cells are arranged, and his numbers are still used. In 1925 von Economo and Koskinas did it again in finer detail. In 1988 Talairach and Tournoux published an atlas with a coordinate system.

#### Slide 16, step 2. Then it was averaged from living people

[![Slide 16, step 2: Then it was averaged from living people](slides/16-2.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#16.2)

MRI changed the source from preserved tissue to living people. MNI305 in 1993 averaged 305 scans. Colin27 averaged 27 scans of one man. ICBM152 averaged 152 people. BigBrain in 2013 went back to tissue, with more than seven thousand slices of one brain.

*Sources: Brodmann & Garey, 1999; von Economo et al., 2009; Ashburner, 2012; Evans et al., 1993; Holmes et al., 1998; Mazziotta et al., 2001; Fonov et al., 2009; Amunts et al., 2013.*

#### Slide 17. A standard brain is an average of many

[![Slide 17: A standard brain is an average of many](slides/17-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#17.1)

MNI305 combines one scan from each of 305 people. ICBM152 does the same with 152. Colin27 is the opposite: 27 scans of a single person, so it is very sharp but shows one individual. An average is representative but blurred. A single brain is sharp but particular.

*Sources: Evans et al., 1993; Mazziotta et al., 2001; Holmes et al., 1998; MNI atlas page.*

#### Slide 18. Two coordinate systems, up to a centimetre apart

[![Slide 18: Two coordinate systems, up to a centimetre apart](slides/18-2.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#18.1)

Talairach's atlas defined the first common coordinate system, and the first DCM paper reported its regions in it. MNI templates are larger and tilted slightly nose down. Lancaster and colleagues found differences above one centimetre in some areas at the front of the brain. For a region a few millimetres wide, that is the difference between hitting and missing it.

*Sources: Lancaster et al., 2007; Brett et al., 2002; Friston et al., 2003, full text.*

#### Slide 19. Nobody agrees how many pieces a brain has

[![Slide 19: Nobody agrees how many pieces a brain has](slides/19-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#19.1)

These six atlases divide the brain into anywhere from 68 to 360 pieces. They also cover different things. Desikan-Killiany and HCP-MMP cover only the cortex, with 34 and 180 regions in each hemisphere. AAL and Brainnetome include deep structures; Brainnetome has 210 cortical and 36 subcortical regions. None is the correct one. The choice depends on the question, and it should be made before looking at the results.

*Sources: Desikan et al., 2006; Tzourio-Mazoyer et al., 2002; Fan et al., 2016; Power et al., 2011; Gordon et al., 2016; Glasser et al., 2016.*

#### Slide 20. The small, deep nuclei were mapped last

[![Slide 20: The small, deep nuclei were mapped last](slides/20-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#20.1)

The thalamus, the brainstem and the other deep nuclei are small and hard to see on ordinary scans. Detailed MRI atlases of them came mostly after 2006, using high field scanners or donated tissue. The brain here is tilted to show its underside. This mesh covers the cortex only, so the deep nuclei themselves are not drawn.

*Sources: Diedrichsen, 2006; Bianciardi et al., 2015; Iglesias et al., 2018; Pauli et al., 2018; Tian et al., 2020.*

## 4.5 The model

#### Slide 21. The model

[![Slide 21: The model](slides/21-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#21.1)

Everything so far tells us where and when signals change. This part asks what is driving what.

#### Slide 22. Moving together is not the same as driving

[![Slide 22: Moving together is not the same as driving](slides/22-2.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#22.1)

Functional connectivity means two signals are statistically related, for example correlated. It cannot say which one drives the other, or whether a third region drives both. Effective connectivity means influence, so it has a direction. Aertsen used the term for spike trains in 1989, and Friston set out the distinction for brain imaging in 1994. The arrow here is an example, not a result.

*Sources: Friston, 1994; Aertsen et al., 1989.*

#### Slide 23. DCM was assembled from earlier pieces

[![Slide 23, step 1: DCM was assembled from earlier pieces](slides/23-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#23.1)

DCM did not appear from nowhere. The idea of effective connectivity, structural equation models, context-dependent coupling, a blood-flow model and a fitting method all existed. The Balloon model came from Buxton, Wong and Frank in California; most of the rest came from the London group.

[![Slide 23, step 2: DCM was assembled from earlier pieces](slides/23-2.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#23.2)

In 2003 Friston, Harrison and Penny put them together. The paper was received in October 2002, accepted in April 2003 and published in NeuroImage that August.

*Sources: Aertsen et al., 1989; Friston, 1994; McIntosh & Gonzalez-Lima, 1994; Friston et al., 1997; Büchel & Friston, 1997; Buxton et al., 1998; Friston et al., 2000; Friston, 2002; Friston et al., 2003; Friston et al., 2003, full text; Ashburner, 2012.*

#### Slide 24. Three questions, three letters

[![Slide 24: Three questions, three letters](slides/24-3.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#24.1)

C is the driving input. In the 2003 example, visual stimulation enters the network at V1 and nowhere else. A is the fixed wiring. V1 connects with V5, V5 with superior parietal cortex, and parietal with inferior frontal cortex, in both directions. B is what the experiment changes. Attention strengthened the backward connections, from frontal to parietal and from parietal to V5: higher areas influencing lower ones. In the same model, visual motion changed the forward link from V1 to V5.

*Sources: Friston et al., 2003; Büchel & Friston, 1997; Friston et al., 2003, full text.*

#### Slide 25. Fitting a model is climbing a hill

[![Slide 25: Fitting a model is climbing a hill](slides/25-3.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#25.1)

Fitting starts with a prior: what we believe about each connection before seeing data, with a wide uncertainty. The method then climbs a landscape called free energy, a score that approximates the evidence for the model. Each step uses the local slope and curvature. At the top it describes the answer as a Gaussian: a best value for each connection and how uncertain it is. The height of the top is used to compare models. This landscape is a drawing, not data.

*Sources: Friston, 2002; Friston et al., 2007; Zeidman et al., 2023.*

#### Slide 26. The first paper tested it three ways

[![Slide 26: The first paper tested it three ways](slides/26-3.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#26.1)

First, simulated data. If you build a network with known connections, does DCM find them? Second, one person listening to single words on a 2 tesla scanner. Repeated sessions should give consistent answers. The three auditory regions are shown on the left side of the brain. Third, a 1997 dataset on attention to moving dots, already analysed with older methods. DCM reached the same conclusion. The 8 millimetre spheres used here became a common habit, not a proven optimum.

*Sources: Friston et al., 2003; Büchel & Friston, 1997; Friston et al., 2003, full text.*

#### Slide 27, step 1. First, tools for choosing between models

[![Slide 27, step 1: First, tools for choosing between models](slides/27-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#27.1)

In the first years the effort went into choosing between models, for one person and then for groups, and into EEG and MEG. In 2009 Moran and colleagues fitted spectra instead of time series, for electrical recordings.

#### Slide 27, step 2. Then, models of the brain at rest

[![Slide 27, step 2: Then, models of the brain at rest](slides/27-2.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#27.2)

Stochastic DCM in 2011 allowed random fluctuations, so a task was no longer needed. Spectral DCM came online in December 2013 and was compared with stochastic DCM in 2015. In 2016, parametric empirical Bayes made group analysis fast.

#### Slide 27, step 3. Then, bigger networks and better teaching

[![Slide 27, step 3: Then, bigger networks and better teaching](slides/27-3.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#27.3)

Regression DCM in 2017 opened the way to whole-brain networks. Reliability across repeated scans was tested in 2018. A large part of the later work is teaching: a two-part tutorial in 2019 and an introduction to spectral DCM in 2024.

*Sources: Friston et al., 2003; Penny et al., 2004; David et al., 2006; Stephan et al., 2007; Stephan et al., 2008; Stephan et al., 2009; Moran et al., 2009; Li et al., 2011; Friston et al., 2011; Friston et al., 2014b; Razi et al., 2015; Friston et al., 2016; Frässle et al., 2017; Almgren et al., 2018; Zeidman et al., 2019a; Zeidman et al., 2019b; Prando et al., 2020; Novelli et al., 2024; Tierney et al., 2025.*

#### Slide 28. Spectral DCM listens to the chord, not the melody

[![Slide 28: Spectral DCM listens to the chord, not the melody](slides/28-2.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#28.1)

At rest there is no task to act as an input, only slow, spontaneous changes. On the left are the four default mode regions used in the SPM manual's example. The arrows are examples of connections, not results. Spectral DCM, by Friston, Kahan, Biswal and Razi, does not fit the wave itself. It fits how strongly regions share each rhythm, from one cycle in 128 seconds up to one in ten seconds, in 32 steps. That makes the problem simpler, because the random fluctuations are described by a smooth curve instead of moment by moment.

*Sources: Friston et al., 2014b; Razi et al., 2015; SPM manual; SPM12 release notes.*

#### Slide 29. From a handful of regions to a whole brain

[![Slide 29: From a handful of regions to a whole brain](slides/29-3.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#29.1)

For years a DCM usually held up to about ten regions, because every added region multiplies the number of connections. In 2017 regression DCM and a large-scale form of spectral DCM reached dozens of regions. By 2021 regression DCM on 7 tesla data covered more than 200 regions and 40,000 connections. The price is a simpler description of the biology.

*Sources: Frässle et al., 2017; Razi et al., 2017; Frässle et al., 2021a.*

#### Slide 30. The strongest objections

[![Slide 30: The strongest objections](slides/30-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#30.1)

A fair history includes the case against. The first objection still stands: conclusions depend on the set of models you chose to compare. The second came from inside. On the third, Smith and colleagues did not test DCM, and their paper says so; they used its blood-flow model only to make the simulated data. The fourth is a reminder that other research traditions ask the same question in other ways.

*Sources: Lohmann et al., 2012; Daunizeau et al., 2011; Smith et al., 2011; Roebroeck et al., 2005; Ramsey et al., 2010; Gilson et al., 2016.*

## 4.6 All four together

#### Slide 31, step 1. 135 years on one page

[![Slide 31, step 1: 135 years on one page](slides/31-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#31.1)

All four histories on one scale. For a century they run separately: physics, and maps drawn from tissue.

#### Slide 31, step 2. The nineties: everything starts at once

[![Slide 31, step 2: The nineties: everything starts at once](slides/31-2.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#31.2)

Between 1988 and 2003 everything starts at once. BOLD, SPM, the MNI template and the idea of effective connectivity all appear within a few years of each other.

#### Slide 31, step 3. After 2003: the strands work together

[![Slide 31, step 3: After 2003: the strands work together](slides/31-3.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#31.3)

After DCM in 2003 the strands depend on each other. Spectral DCM needs resting-state data, clean signals and well-placed regions before it can say anything.

## 4.7 Discussion

These points are this work's own reading of the history, not claims made by the sources.

#### Slide 32. What the history teaches anyone starting now

[![Slide 32: What the history teaches anyone starting now](slides/32-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#32.1)

Four practical lessons. State the coordinate space. Do not take the 8 millimetre sphere for granted: the 2003 paper used 4 millimetres for one dataset and 8 for the other. Treat head movement as part of the analysis. And be careful with small groups, because repeatability has rarely been tested on real data.

*Sources: Lancaster et al., 2007; Friston et al., 2003, full text; Power et al., 2012; Almgren et al., 2018.*

#### Slide 33. Words used here

[![Slide 33: Words used here](slides/33-1.webp)](https://mfala22ss.github.io/dcm-fmri-atlas-history/#33.1)

The main words, in plain language.

## 4.8 Limits

- **Claims come mostly from abstracts.** An abstract shows what a paper reports, not that the report is right. Read the descriptions as "the paper reports".
- **The earliest DCM run is not certain.** No publication before the 2003 paper was found, and unpublished runs cannot be checked.
- **Two details about the old atlases were not checked at the source:** whether Brodmann and Talairach each worked mainly from a single brain, as is often said.
- **The story centres on London,** where SPM and DCM were made. A history written by the causal discovery community would give DCM a smaller part.
- **The choice of milestones is a judgement.** It was not a systematic search.
- **A checked DOI is not a checked claim.** It shows the paper exists and is cited correctly, nothing more.

The full text lists every open point in its own [Limits section](history/dcm-fmri-atlas-history.md#limits).

# 5. Every file, explained

## Top level

| File | What it does |
|---|---|
| [`README.md`](README.md) | This page. |
| [`CITATION.cff`](CITATION.cff) | The citation that GitHub's "Cite this repository" button reads. |
| [`LICENSE`](LICENSE)<br>[`LICENSE-CC-BY-4.0.txt`](LICENSE-CC-BY-4.0.txt)<br>[`LICENSE-SPM-GPL-2.0.txt`](LICENSE-SPM-GPL-2.0.txt) | MIT for the code, CC BY 4.0 for text and figures, and SPM's licence for the brain surface. |
| [`slides/`](slides) | The pictures shown on this page, named by slide and step. |

## `docs/`: what the website shows

| File | What it does |
|---|---|
| [`index.html`](docs/index.html) | The whole presentation in one file. It also works offline: download it and open it in a browser. |
| [`history-in-four-strands.pdf`](docs/history-in-four-strands.pdf) | One page for every step of every slide. |

## `history/`: the full text

| File | What it does |
|---|---|
| [`dcm-fmri-atlas-history.md`](history/dcm-fmri-atlas-history.md)<br>[`dcm-fmri-atlas-history.pdf`](history/dcm-fmri-atlas-history.pdf) | The written history: DCM, fMRI, processing, atlases, one merged timeline, limits, glossary and all 226 references. |
| [`references-verified.csv`](history/references-verified.csv) | All 233 checked records: DOI, first author, year, title, journal and the result of the check. |
| [`build/history.src.md`](history/build/history.src.md) | The text that is edited by hand. Citations are written as keys, such as `{friston2003dcm}`. |
| [`build/verified.json`](history/build/verified.json) | The Crossref record behind each key. |
| [`build/build.py`](history/build/build.py) | Turns keys into citations and writes the reference list, the `.md`, the `.pdf` and the `.csv`. It stops if a key has no checked record. |
| [`build/check_dois.py`](history/build/check_dois.py) | Looks up every DOI on Crossref again and reports any difference. |
| [`build/header.tex`](history/build/header.tex) | The page design of the PDF. |

## `presentation/`: the source of the slides

| File | What it does |
|---|---|
| [`README.md`](presentation/README.md) | Short notes for editing the slides. |
| [`src/slides/`](presentation/src/slides) | The slides and their notes, one file per chapter: `opening`, `signal`, `software`, `atlas`, `model`, `model-figures`, `closing` and `references`. `index.js` sets the order. |
| [`src/App.jsx`](presentation/src/App.jsx)<br>[`src/main.jsx`](presentation/src/main.jsx) | Moving between slides, keys, notes and scaling to the screen, and the starting point of the page. |
| [`src/Brain.jsx`](presentation/src/Brain.jsx) | The 3D brain with its regions and arrows. |
| [`src/Strands.jsx`](presentation/src/Strands.jsx)<br>[`src/Timeline.jsx`](presentation/src/Timeline.jsx) | The four coloured strands, and the timelines. A timeline stops with an error if two labels would overlap. |
| [`src/ui.jsx`](presentation/src/ui.jsx)<br>[`src/theme.js`](presentation/src/theme.js)<br>[`src/styles.css`](presentation/src/styles.css) | Shared pieces, colours and text styles. |
| [`src/coords.js`](presentation/src/coords.js) | The published coordinates of each region. |
| [`src/cites.json`](presentation/src/cites.json)<br>[`src/references.json`](presentation/src/references.json) | The citation labels the slides may use, and the reference slides' entries. An unknown label stops the slide. |
| [`src/brain/cortex.json`](presentation/src/brain/cortex.json)<br>[`src/brain/glass.json`](presentation/src/brain/glass.json) | The brain surface and its outlines, made from SPM25. |
| [`scripts/prep_brain.py`](presentation/scripts/prep_brain.py) | Makes those two brain files from a copy of SPM25. |
| [`scripts/references.py`](presentation/scripts/references.py) | Collects the full reference for every paper the slides cite. |
| [`scripts/check.mjs`](presentation/scripts/check.mjs)<br>[`scripts/capture.mjs`](presentation/scripts/capture.mjs)<br>[`scripts/extra.mjs`](presentation/scripts/extra.mjs) | Checks before each build, pictures of every slide, and tests of motion, notes, clicks and phone size. |
| [`index.html`](presentation/index.html)<br>[`package.json`](presentation/package.json)<br>[`package-lock.json`](presentation/package-lock.json)<br>[`vite.config.js`](presentation/vite.config.js) | The page shell, the exact package versions and the build settings. |

# 6. Replicate it

**You need** Python 3 for the reference check. The PDF also needs [pandoc](https://pandoc.org/) and XeLaTeX, with the fonts Palatino, Helvetica Neue and Menlo (part of macOS; change them at the end of `build.py` on other systems). The slides need [Node.js](https://nodejs.org/) (built with version 25).

**1. Check the references again** (about 90 seconds, no packages needed)

```bash
git clone https://github.com/mfala22ss/dcm-fmri-atlas-history.git
cd dcm-fmri-atlas-history
python3 history/build/check_dois.py
```

It should end with `229 of 233 match` and list four known faults.

**2. Rebuild the text**

```bash
python3 history/build/build.py
```

**3. Rebuild the presentation**

```bash
cd presentation
npm ci
npm run build                     # writes dist/index.html
npm run capture -- pictures       # opens every slide offline and reports errors (needs Chrome)
```

On Windows or Linux, set `CHROME_PATH` to your copy of Chrome before the last command.

**4. Remake the brain surface** (optional; needs [SPM25](https://www.fil.ion.ucl.ac.uk/spm/software/), numpy and matplotlib)

```bash
python3 scripts/prep_brain.py /path/to/spm
```

**To add a paper:** add its record to `verified.json`, cite its key in `history.src.md`, then run the check and the build.

# 7. Licence and citation

**What you must do.** The MIT licence for the code requires you to keep the copyright notice, "Copyright (c) 2026 Meshaal Alenezi", in every copy or substantial part. CC BY 4.0 for the text, figures and slides requires you to credit Meshaal Alenezi, link to the licence and say what you changed.

**What you are asked to do.** Cite this repository in any paper, thesis, talk, post or software that uses it or builds on its ideas, methods or findings. Copyright does not cover ideas, so this part is a request based on normal academic practice, not a condition of the licence.

- **Code: [MIT](LICENSE).**
- **Text, figures and slides: [CC BY 4.0](LICENSE-CC-BY-4.0.txt).**
- **Brain surface: [GNU GPL, version 2 or later](LICENSE-SPM-GPL-2.0.txt).** `cortex.json` and `glass.json` are derived from SPM25 (Wellcome Centre for Human Neuroimaging) and stay under SPM's licence. `docs/index.html` contains them, so anyone who passes on that file should follow the GPL for that part; its full source is in `presentation/`.
- **Built into the presentation:** React, Motion, react-spring, React Three Fiber and three.js (MIT), and the font Schibsted Grotesk (SIL Open Font License).
- **Cite as:** Alenezi, M. (2026). *A history of fMRI, brain atlases and dynamic causal modelling, 1890 to 2025*. GitHub. https://github.com/mfala22ss/dcm-fmri-atlas-history

# 8. References

These are the sources cited in the presentation and on this page. The DOI of each paper was checked on Crossref on 29 December 2026. All 226 references of the full text are in [its reference list](history/dcm-fmri-atlas-history.md#verification-note-and-references).

1. Aertsen, A. M., Gerstein, G. L., Habib, M. K., et al. (1989). Dynamics of neuronal firing correlation: modulation of "effective connectivity". Journal of Neurophysiology 61, 900-917. https://doi.org/10.1152/jn.1989.61.5.900
2. Almgren, H., Van de Steen, F., Kühn, S., et al. (2018). Variability and reliability of effective connectivity within the core default mode network: A multi-site longitudinal spectral DCM study. NeuroImage 183, 757-768. https://doi.org/10.1016/j.neuroimage.2018.08.053
3. Amunts, K., Lepage, C., Borgeat, L., et al. (2013). BigBrain: An Ultrahigh-Resolution 3D Human Brain Model. Science 340, 1472-1475. https://doi.org/10.1126/science.1235381
4. Andersson, J. L. R., Skare, S., Ashburner, J. (2003). How to correct susceptibility distortions in spin-echo echo-planar images: application to diffusion tensor imaging. NeuroImage 20, 870-888. https://doi.org/10.1016/S1053-8119(03)00336-7
5. Ashburner, J., Friston, K. J. (2005). Unified segmentation. NeuroImage 26, 839-851. https://doi.org/10.1016/j.neuroimage.2005.02.018
6. Ashburner, J. (2012). SPM: A history. NeuroImage 62, 791-800. https://doi.org/10.1016/j.neuroimage.2011.10.025
7. Bandettini, P. A., Wong, E. C., Hinks, R. S., et al. (1992). Time course EPI of human brain function during task activation. Magnetic Resonance in Medicine 25, 390-397. https://doi.org/10.1002/mrm.1910250220
8. Behzadi, Y., Restom, K., Liau, J., et al. (2007). A component based noise correction method (CompCor) for BOLD and perfusion based fMRI. NeuroImage 37, 90-101. https://doi.org/10.1016/j.neuroimage.2007.04.042
9. Belliveau, J. W., Kennedy, D. N., McKinstry, R. C., et al. (1991). Functional Mapping of the Human Visual Cortex by Magnetic Resonance Imaging. Science 254, 716-719. https://doi.org/10.1126/science.1948051
10. Bianciardi, M., Toschi, N., Edlow, B. L., et al. (2015). Toward an In Vivo Neuroimaging Template of Human Brainstem Nuclei of the Ascending Arousal, Autonomic, and Motor Systems. Brain Connectivity 5, 597-607. https://doi.org/10.1089/brain.2015.0347
11. Biswal, B., Zerrin Yetkin, F., Haughton, V. M., et al. (1995). Functional connectivity in the motor cortex of resting human brain using echo‐planar mri. Magnetic Resonance in Medicine 34, 537-541. https://doi.org/10.1002/mrm.1910340409
12. Biswal, B. B., Mennes, M., Zuo, X., et al. (2010). Toward discovery science of human brain function. Proceedings of the National Academy of Sciences 107, 4734-4739. https://doi.org/10.1073/pnas.0911855107
13. Bloch, F. (1946). Nuclear Induction. Physical Review 70, 460-474. https://doi.org/10.1103/PhysRev.70.460
14. Botvinik-Nezer, R., Holzmeister, F., Camerer, C. F., et al. (2020). Variability in the analysis of a single neuroimaging dataset by many teams. Nature 582, 84-88. https://doi.org/10.1038/s41586-020-2314-9
15. Brett, M., Johnsrude, I. S., Owen, A. M. (2002). The problem of functional localization in the human brain. Nature Reviews Neuroscience 3, 243-249. https://doi.org/10.1038/nrn756
16. Brodmann, K., Garey, L. J. (1999). Brodmann's ‘Localisation in the Cerebral Cortex’ (1909 original; English translation by L. J. Garey). https://doi.org/10.1142/p151
17. Buxton, R. B., Wong, E. C., Frank, L. R. (1998). Dynamics of blood flow and oxygenation changes during brain activation: The balloon model. Magnetic Resonance in Medicine 39, 855-864. https://doi.org/10.1002/mrm.1910390602
18. Büchel, C., Friston, K. J. (1997). Modulation of connectivity in visual pathways by attention: cortical interactions evaluated with structural equation modelling and fMRI. Cerebral Cortex 7, 768-778. https://doi.org/10.1093/cercor/7.8.768
19. Cox, R. W. (1996). AFNI: Software for Analysis and Visualization of Functional Magnetic Resonance Neuroimages. Computers and Biomedical Research 29, 162-173. https://doi.org/10.1006/cbmr.1996.0014
20. Daunizeau, J., David, O., Stephan, K. E. (2011). Dynamic causal modelling: A critical review of the biophysical and statistical foundations. NeuroImage 58, 312-322. https://doi.org/10.1016/j.neuroimage.2009.11.062
21. David, O., Kiebel, S. J., Harrison, L. M., et al. (2006). Dynamic causal modeling of evoked responses in EEG and MEG. NeuroImage 30, 1255-1272. https://doi.org/10.1016/j.neuroimage.2005.10.045
22. Desikan, R. S., Ségonne, F., Fischl, B., et al. (2006). An automated labeling system for subdividing the human cerebral cortex on MRI scans into gyral based regions of interest. NeuroImage 31, 968-980. https://doi.org/10.1016/j.neuroimage.2006.01.021
23. Diedrichsen, J. (2006). A spatially unbiased atlas template of the human cerebellum. NeuroImage 33, 127-138. https://doi.org/10.1016/j.neuroimage.2006.05.056
24. Eklund, A., Nichols, T. E., Knutsson, H. (2016). Cluster failure: Why fMRI inferences for spatial extent have inflated false-positive rates. Proceedings of the National Academy of Sciences 113, 7900-7905. https://doi.org/10.1073/pnas.1602413113
25. Esteban, O., Markiewicz, C. J., Blair, R. W., et al. (2019). fMRIPrep: a robust preprocessing pipeline for functional MRI. Nature Methods 16, 111-116. https://doi.org/10.1038/s41592-018-0235-4
26. Evans, A. C., Collins, D. L., Mills, S. R., et al. (1993). 3D statistical neuroanatomical models from 305 MRI volumes. 1993 IEEE Conference Record Nuclear Science Symposium and Medical Imaging Conference, 1813-1817. https://doi.org/10.1109/NSSMIC.1993.373602
27. Fan, L., Li, H., Zhuo, J., et al. (2016). The Human Brainnetome Atlas: A New Brain Atlas Based on Connectional Architecture. Cerebral Cortex 26, 3508-3526. https://doi.org/10.1093/cercor/bhw157
28. Fonov, V., Evans, A., McKinstry, R., et al. (2009). Unbiased nonlinear average age-appropriate brain templates from birth to adulthood. NeuroImage 47, S102. https://doi.org/10.1016/S1053-8119(09)70884-5
29. Fox, P. T., Raichle, M. E. (1986). Focal physiological uncoupling of cerebral blood flow and oxidative metabolism during somatosensory stimulation in human subjects. Proceedings of the National Academy of Sciences 83, 1140-1144. https://doi.org/10.1073/pnas.83.4.1140
30. Friston, K. J., Holmes, A. P., Worsley, K. J., et al. (1994). Statistical parametric maps in functional imaging: A general linear approach. Human Brain Mapping 2, 189-210. https://doi.org/10.1002/hbm.460020402
31. Friston, K. J., Williams, S., Howard, R., et al. (1996). Movement‐Related effects in fMRI time‐series. Magnetic Resonance in Medicine 35, 346-355. https://doi.org/10.1002/mrm.1910350312
32. Friston, K. J., Buechel, C., Fink, G. R., et al. (1997). Psychophysiological and Modulatory Interactions in Neuroimaging. NeuroImage 6, 218-229. https://doi.org/10.1006/nimg.1997.0291
33. Friston, K. J., Mechelli, A., Turner, R., et al. (2000). Nonlinear Responses in fMRI: The Balloon Model, Volterra Kernels, and Other Hemodynamics. NeuroImage 12, 466-477. https://doi.org/10.1006/nimg.2000.0630
34. Friston, K. J., Harrison, L., Penny, W. (2003). Dynamic causal modelling. NeuroImage 19, 1273-1302. https://doi.org/10.1016/S1053-8119(03)00202-7
35. Friston, K., Mattout, J., Trujillo-Barreto, N., et al. (2007). Variational free energy and the Laplace approximation. NeuroImage 34, 220-234. https://doi.org/10.1016/j.neuroimage.2006.08.035
36. Friston, K. J., Li, B., Daunizeau, J., et al. (2011). Network discovery with DCM. NeuroImage 56, 1202-1221. https://doi.org/10.1016/j.neuroimage.2010.12.039
37. Friston, K. J., Kahan, J., Biswal, B., et al. (2014b). A DCM for resting state fMRI. NeuroImage 94, 396-407. https://doi.org/10.1016/j.neuroimage.2013.12.009
38. Friston, K. J., Litvak, V., Oswal, A., et al. (2016). Bayesian model reduction and empirical Bayes for group (DCM) studies. NeuroImage 128, 413-431. https://doi.org/10.1016/j.neuroimage.2015.11.015
39. Friston, K. J. (1994). Functional and effective connectivity in neuroimaging: A synthesis. Human Brain Mapping 2, 56-78. https://doi.org/10.1002/hbm.460020107
40. Friston, K. J. (2002). Bayesian Estimation of Dynamical Systems: An Application to fMRI. NeuroImage 16, 513-530. https://doi.org/10.1006/nimg.2001.1044
41. Frässle, S., Lomakina, E. I., Razi, A., et al. (2017). Regression DCM for fMRI. NeuroImage 155, 406-421. https://doi.org/10.1016/j.neuroimage.2017.02.090
42. Frässle, S., Manjaly, Z. M., Do, C. T., et al. (2021a). Whole-brain estimates of directed connectivity for human connectomics. NeuroImage 225, 117491. https://doi.org/10.1016/j.neuroimage.2020.117491
43. Gilson, M., Moreno-Bote, R., Ponce-Alvarez, A., et al. (2016). Estimation of Directed Effective Connectivity from fMRI Functional Connectivity Hints at Asymmetries of Cortical Connectome. PLOS Computational Biology 12, e1004762. https://doi.org/10.1371/journal.pcbi.1004762
44. Glasser, M. F., Coalson, T. S., Robinson, E. C., et al. (2016). A multi-modal parcellation of human cerebral cortex. Nature 536, 171-178. https://doi.org/10.1038/nature18933
45. Glover, G. H., Li, T., Ress, D. (2000). Image-based method for retrospective correction of physiological motion effects in fMRI: RETROICOR. Magnetic Resonance in Medicine 44, 162-167. https://doi.org/10.1002/1522-2594(200007)44:1%3C162::AID-MRM23%3E3.0.CO;2-E
46. Gordon, E. M., Laumann, T. O., Adeyemo, B., et al. (2016). Generation and Evaluation of a Cortical Area Parcellation from Resting-State Correlations. Cerebral Cortex 26, 288-303. https://doi.org/10.1093/cercor/bhu239
47. Greicius, M. D., Krasnow, B., Reiss, A. L., et al. (2003). Functional connectivity in the resting brain: A network analysis of the default mode hypothesis. Proceedings of the National Academy of Sciences 100, 253-258. https://doi.org/10.1073/pnas.0135058100
48. Greve, D. N., Fischl, B. (2009). Accurate and robust brain image alignment using boundary-based registration. NeuroImage 48, 63-72. https://doi.org/10.1016/j.neuroimage.2009.06.060
49. Holmes, C. J., Hoge, R., Collins, L., et al. (1998). Enhancement of MR Images Using Registration for Signal Averaging. Journal of Computer Assisted Tomography 22, 324-333. https://doi.org/10.1097/00004728-199803000-00032
50. Iglesias, J. E., Insausti, R., Lerma-Usabiaga, G., et al. (2018). A probabilistic atlas of the human thalamic nuclei combining ex vivo MRI and histology. NeuroImage 183, 314-326. https://doi.org/10.1016/j.neuroimage.2018.08.012
51. Jenkinson, M., Smith, S. (2001). A global optimisation method for robust affine registration of brain images. Medical Image Analysis 5, 143-156. https://doi.org/10.1016/S1361-8415(01)00036-6
52. Jenkinson, M., Bannister, P., Brady, M., et al. (2002). Improved Optimization for the Robust and Accurate Linear Registration and Motion Correction of Brain Images. NeuroImage 17, 825-841. https://doi.org/10.1006/nimg.2002.1132
53. Jezzard, P., Balaban, R. S. (1995). Correction for geometric distortion in echo planar images from B0 field variations. Magnetic Resonance in Medicine 34, 65-73. https://doi.org/10.1002/mrm.1910340111
54. Kasper, L., Bollmann, S., Diaconescu, A. O., et al. (2017). The PhysIO Toolbox for Modeling Physiological Noise in fMRI Data. Journal of Neuroscience Methods 276, 56-72. https://doi.org/10.1016/j.jneumeth.2016.10.019
55. Kwong, K. K., Belliveau, J. W., Chesler, D. A., et al. (1992). Dynamic magnetic resonance imaging of human brain activity during primary sensory stimulation. Proceedings of the National Academy of Sciences 89, 5675-5679. https://doi.org/10.1073/pnas.89.12.5675
56. Kwong, K. K. (2012). Record of a single fMRI experiment in May of 1991. NeuroImage 62, 610-612. https://doi.org/10.1016/j.neuroimage.2011.07.089
57. Lancaster, J. L., Tordesillas‐Gutiérrez, D., Martinez, M., et al. (2007). Bias between MNI and Talairach coordinates analyzed using the ICBM‐152 brain template. Human Brain Mapping 28, 1194-1205. https://doi.org/10.1002/hbm.20345
58. Lauterbur, P. C. (1973). Image Formation by Induced Local Interactions: Examples Employing Nuclear Magnetic Resonance. Nature 242, 190-191. https://doi.org/10.1038/242190a0
59. Li, B., Daunizeau, J., Stephan, K. E., et al. (2011). Generalised filtering and stochastic DCM for fMRI. NeuroImage 58, 442-457. https://doi.org/10.1016/j.neuroimage.2011.01.085
60. Lohmann, G., Erfurth, K., Müller, K., et al. (2012). Critical comments on dynamic causal modelling. NeuroImage 59, 2322-2329. https://doi.org/10.1016/j.neuroimage.2011.09.025
61. Mansfield, P. (1977). Multi-planar image formation using NMR spin echoes. Journal of Physics C: Solid State Physics 10, L55-L58. https://doi.org/10.1088/0022-3719/10/3/004
62. Marek, S., Tervo-Clemmens, B., Calabro, F. J., et al. (2022). Reproducible brain-wide association studies require thousands of individuals. Nature 603, 654-660. https://doi.org/10.1038/s41586-022-04492-9
63. Markiewicz, C. J., Gorgolewski, K. J., Feingold, F., et al. (2021). The OpenNeuro resource for sharing of neuroscience data. eLife 10. https://doi.org/10.7554/eLife.71774
64. Mazziotta, J., Toga, A., Evans, A., et al. (2001). A probabilistic atlas and reference system for the human brain: International Consortium for Brain Mapping (ICBM). Philosophical Transactions of the Royal Society of London. Series B: Biological Sciences 356, 1293-1322. https://doi.org/10.1098/rstb.2001.0915
65. McIntosh, A. R., Gonzalez‐Lima, F. (1994). Structural equation modeling and its application to network analysis in functional brain imaging. Human Brain Mapping 2, 2-22. https://doi.org/10.1002/hbm.460020104
66. Moran, R. J., Stephan, K. E., Seidenbecher, T., et al. (2009). Dynamic causal models of steady-state responses. NeuroImage 44, 796-811. https://doi.org/10.1016/j.neuroimage.2008.09.048
67. Novelli, L., Friston, K., Razi, A. (2024). Spectral dynamic causal modeling: A didactic introduction and its relationship with functional connectivity. Network Neuroscience 8, 178-202. https://doi.org/10.1162/netn_a_00348
68. Ogawa, S., Lee, T. M., Kay, A. R., et al. (1990a). Brain magnetic resonance imaging with contrast dependent on blood oxygenation. Proceedings of the National Academy of Sciences 87, 9868-9872. https://doi.org/10.1073/pnas.87.24.9868
69. Ogawa, S., Tank, D. W., Menon, R., et al. (1992). Intrinsic signal changes accompanying sensory stimulation: functional brain mapping with magnetic resonance imaging. Proceedings of the National Academy of Sciences 89, 5951-5955. https://doi.org/10.1073/pnas.89.13.5951
70. Pauli, W. M., Nili, A. N., Tyszka, J. M. (2018). A high-resolution probabilistic in vivo atlas of human subcortical brain nuclei. Scientific Data 5. https://doi.org/10.1038/sdata.2018.63
71. Pauling, L., Coryell, C. D. (1936). The Magnetic Properties and Structure of Hemoglobin, Oxyhemoglobin and Carbonmonoxyhemoglobin. Proceedings of the National Academy of Sciences 22, 210-216. https://doi.org/10.1073/pnas.22.4.210
72. Penny, W. D., Stephan, K. E., Mechelli, A., et al. (2004). Comparing dynamic causal models. NeuroImage 22, 1157-1172. https://doi.org/10.1016/j.neuroimage.2004.03.026
73. Poldrack, R. A., Barch, D. M., Mitchell, J. P., et al. (2013). Toward open sharing of task-based fMRI data: the OpenfMRI project. Frontiers in Neuroinformatics 7. https://doi.org/10.3389/fninf.2013.00012
74. Poldrack, R. A., Congdon, E., Triplett, W., et al. (2016). A phenome-wide examination of neural and cognitive function. Scientific Data 3. https://doi.org/10.1038/sdata.2016.110
75. Power, J. D., Cohen, A. L., Nelson, S. M., et al. (2011). Functional Network Organization of the Human Brain. Neuron 72, 665-678. https://doi.org/10.1016/j.neuron.2011.09.006
76. Power, J. D., Barnes, K. A., Snyder, A. Z., et al. (2012). Spurious but systematic correlations in functional connectivity MRI networks arise from subject motion. NeuroImage 59, 2142-2154. https://doi.org/10.1016/j.neuroimage.2011.10.018
77. Prando, G., Zorzi, M., Bertoldo, A., et al. (2020). Sparse DCM for whole-brain effective connectivity from resting-state fMRI data. NeuroImage 208, 116367. https://doi.org/10.1016/j.neuroimage.2019.116367
78. Pruim, R. H. R., Mennes, M., van Rooij, D., et al. (2015). ICA-AROMA: A robust ICA-based strategy for removing motion artifacts from fMRI data. NeuroImage 112, 267-277. https://doi.org/10.1016/j.neuroimage.2015.02.064
79. Purcell, E. M., Torrey, H. C., Pound, R. V. (1946). Resonance Absorption by Nuclear Magnetic Moments in a Solid. Physical Review 69, 37-38. https://doi.org/10.1103/PhysRev.69.37
80. Raichle, M. E., MacLeod, A. M., Snyder, A. Z., et al. (2001). A default mode of brain function. Proceedings of the National Academy of Sciences 98, 676-682. https://doi.org/10.1073/pnas.98.2.676
81. Ramsey, J. D., Hanson, S. J., Hanson, C., et al. (2010). Six problems for causal inference from fMRI. NeuroImage 49, 1545-1558. https://doi.org/10.1016/j.neuroimage.2009.08.065
82. Razi, A., Kahan, J., Rees, G., et al. (2015). Construct validation of a DCM for resting state fMRI. NeuroImage 106, 1-14. https://doi.org/10.1016/j.neuroimage.2014.11.027
83. Razi, A., Seghier, M. L., Zhou, Y., et al. (2017). Large-scale DCMs for resting-state fMRI. Network Neuroscience 1, 222-241. https://doi.org/10.1162/NETN_a_00015
84. Roebroeck, A., Formisano, E., Goebel, R. (2005). Mapping directed influence over the brain using Granger causality and fMRI. NeuroImage 25, 230-242. https://doi.org/10.1016/j.neuroimage.2004.11.017
85. Roy, C. S., Sherrington, C. S. (1890). On the Regulation of the Blood‐supply of the Brain. The Journal of Physiology 11, 85-158. https://doi.org/10.1113/jphysiol.1890.sp000321
86. Satterthwaite, T. D., Wolf, D. H., Loughead, J., et al. (2012). Impact of in-scanner head motion on multiple measures of functional connectivity: Relevance for studies of neurodevelopment in youth. NeuroImage 60, 623-632. https://doi.org/10.1016/j.neuroimage.2011.12.063
87. Smith, S. M., Jenkinson, M., Woolrich, M. W., et al. (2004). Advances in functional and structural MR image analysis and implementation as FSL. NeuroImage 23, S208-S219. https://doi.org/10.1016/j.neuroimage.2004.07.051
88. Smith, S. M., Miller, K. L., Salimi-Khorshidi, G., et al. (2011). Network modelling methods for FMRI. NeuroImage 54, 875-891. https://doi.org/10.1016/j.neuroimage.2010.08.063
89. Stephan, K. E., Weiskopf, N., Drysdale, P. M., et al. (2007). Comparing hemodynamic models with DCM. NeuroImage 38, 387-401. https://doi.org/10.1016/j.neuroimage.2007.07.040
90. Stephan, K. E., Kasper, L., Harrison, L. M., et al. (2008). Nonlinear dynamic causal models for fMRI. NeuroImage 42, 649-662. https://doi.org/10.1016/j.neuroimage.2008.04.262
91. Stephan, K. E., Penny, W. D., Daunizeau, J., et al. (2009). Bayesian model selection for group studies. NeuroImage 46, 1004-1017. https://doi.org/10.1016/j.neuroimage.2009.03.025
92. Thulborn, K. R., Waterton, J. C., Matthews, P. M., et al. (1982). Oxygenation dependence of the transverse relaxation time of water protons in whole blood at high field. Biochimica et Biophysica Acta (BBA) - General Subjects 714, 265-270. https://doi.org/10.1016/0304-4165(82)90333-6
93. Tian, Y., Margulies, D. S., Breakspear, M., et al. (2020). Topographic organization of the human subcortex unveiled with functional connectivity gradients. Nature Neuroscience 23, 1421-1432. https://doi.org/10.1038/s41593-020-00711-6
94. Tierney, T. M., Alexander, N. A., Ashburner, J., et al. (2025). SPM 25: open source neuroimaging analysis software. Journal of Open Source Software 10, 8103. https://doi.org/10.21105/joss.08103
95. Tzourio-Mazoyer, N., Landeau, B., Papathanassiou, D., et al. (2002). Automated Anatomical Labeling of Activations in SPM Using a Macroscopic Anatomical Parcellation of the MNI MRI Single-Subject Brain. NeuroImage 15, 273-289. https://doi.org/10.1006/nimg.2001.0978
96. Van Dijk, K. R. A., Sabuncu, M. R., Buckner, R. L. (2012). The influence of head motion on intrinsic functional connectivity MRI. NeuroImage 59, 431-438. https://doi.org/10.1016/j.neuroimage.2011.07.044
97. Van Essen, D. C., Smith, S. M., Barch, D. M., et al. (2013). The WU-Minn Human Connectome Project: An overview. NeuroImage 80, 62-79. https://doi.org/10.1016/j.neuroimage.2013.05.041
98. von Economo, C., Koskinas, G., Triarhou, L. C. (2009). Cellular Structure of the Human Cerebral Cortex (1925 original; English translation edited by L. C. Triarhou). https://doi.org/10.1159/isbn.978-3-8055-9062-4
99. Whitfield-Gabrieli, S., Nieto-Castanon, A. (2012). Conn : A Functional Connectivity Toolbox for Correlated and Anticorrelated Brain Networks. Brain Connectivity 2, 125-141. https://doi.org/10.1089/brain.2012.0073
100. Zeidman, P., Jafarian, A., Corbin, N., et al. (2019a). A guide to group effective connectivity analysis, part 1: First level analysis with DCM for fMRI. NeuroImage 200, 174-190. https://doi.org/10.1016/j.neuroimage.2019.06.031
101. Zeidman, P., Jafarian, A., Seghier, M. L., et al. (2019b). A guide to group effective connectivity analysis, part 2: Second level analysis with PEB. NeuroImage 200, 12-25. https://doi.org/10.1016/j.neuroimage.2019.06.032
102. Zeidman, P., Friston, K., Parr, T. (2023). A primer on Variational Laplace (VL). NeuroImage 279, 120310. https://doi.org/10.1016/j.neuroimage.2023.120310
103. Wellcome Centre for Human Neuroimaging. SPM software page. https://www.fil.ion.ucl.ac.uk/spm/software/
104. Wellcome Centre for Human Neuroimaging. SPM12 release notes. https://www.fil.ion.ucl.ac.uk/spm/software/spm12/SPM12_Release_Notes.pdf
105. SPM developers. SPM8 release history. https://github.com/spm/spm8
106. SPM developers. SPM12 release history. https://github.com/spm/spm12
107. SPM developers. SPM manual, spectral DCM chapter. https://www.fil.ion.ucl.ac.uk/spm/docs/manual/dcm_rs/dcm_rs/
108. Montreal Neurological Institute. MNI brain atlases. https://nist.mni.mcgill.ca/atlases/
