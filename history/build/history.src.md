---
title: "DCM, spectral DCM, fMRI, fMRI processing and brain atlases"
subtitle: "A history and timeline from 1890 to 2025, with every dated paper checked on Crossref"
author: "Meshaal Alenezi"
date: "2026"
---

# How to read this document

**What it covers.** Four histories that meet whenever a spectral DCM study is run: (1) dynamic causal modelling (DCM) and its resting-state form, spectral DCM (spDCM); (2) functional MRI itself, from blood physiology to the BOLD signal; (3) fMRI processing, meaning the software and the preprocessing and denoising methods; (4) brain atlases and templates, meaning the coordinate spaces and the parcellations that define nodes.

**How it was verified.** Every dated paper in this document carries a DOI that was resolved against Crossref on 27 September 2026, with first author and year checked by script (230 of 233 matched outright; the other 3 are Crossref metadata typos, listed in the verification note at the end). Content claims about a paper come from its abstract (retrieved from Europe PMC the same day), from its full text where noted, or from a primary file such as the SPM source code. The citation list at the end is generated from the Crossref records, so volume and page numbers are Crossref's, not recalled.

**Status tags used in the text.**

| Tag | Meaning |
|---|---|
| (no tag) | Retrieved and checked against the cited source. |
| [UNVERIFIED] | Stated from general knowledge and not checked against a source. Treat as a lead, not a fact. |
| ANALYSIS | The author's inference or synthesis, not a claim made by a source. |
| [W1] ... [L6] | A web page or a file from SPM25, listed under "Non-DOI sources". |

**The spine.** The overall structure is an inference, not something a source states: four strands that each supply one layer of a DCM analysis.

| Strand | Where it sits in a spDCM analysis | Its job |
|---|---|---|
| 1. fMRI physics and physiology | The data. | Explains why a T2*-weighted MR image changes when neurons fire (the BOLD effect), which is what DCM's haemodynamic model has to reproduce. |
| 2. fMRI processing | Between scanner and model. | Turns raw images into clean regional time series: realignment, normalisation to a template, denoising, confound regression. Every choice here changes the cross-spectra spDCM fits. |
| 3. Atlases and templates | Defines the nodes. | Supplies the coordinate space (Talairach, MNI305, ICBM152 variants) and the named regions or parcels from which node coordinates or masks are taken. |
| 4. DCM and spDCM | The model. | A generative model of hidden neuronal coupling plus haemodynamics, inverted by Bayesian methods to give directed (effective) connectivity. spDCM fits the cross-spectral density of resting data rather than the time series. |

One thing the table hides that changes how you use it: the strands are not independent. A template choice in strand 3 (for example MNI152NLin2009cAsym versus the 2009b template of an atlas) is a preprocessing choice in strand 2, and it moves the node, which moves the DCM result in strand 4. Part 6 lists the places where this matters for a new study.

# Part 1. Dynamic causal modelling

## 1.1 Who made DCM

DCM was introduced by **Karl J. Friston, L. Harrison and W. Penny** of the Wellcome Department of Imaging Neuroscience, Institute of Neurology, Queen Square, London, in the paper "Dynamic causal modelling" {friston2003dcm}. The primary PDF [L6] records: received 18 October 2002, revised 7 March 2003, accepted 2 April 2003; published in *NeuroImage* volume 19, August 2003.

Attributing DCM to one person oversimplifies it (ANALYSIS). It stood on at least five earlier pieces of work, most of them from the same London group, and one crucial piece from California:

| Year | Precursor | What DCM took from it |
|---|---|---|
| 1989 | {aertsen1989} | Spike-train correlation analysis whose title already speaks of modulation of "effective connectivity" between neurons. The term predates neuroimaging; Friston 1994 carried it into imaging. |
| 1994 | {friston1994fc} | Defined functional connectivity (statistical dependence) versus effective connectivity (the influence one neural system exerts over another) for neuroimaging. |
| 1994 | {mcintosh1994} | Structural equation modelling (SEM) of imaging data: the dominant effective connectivity method before DCM. |
| 1997 | {friston1997ppi} | Psychophysiological interactions: context-dependent coupling, the idea DCM's bilinear term formalises. |
| 1997 | {buchel1997} | SEM applied to attention to visual motion in 3 subjects. This became DCM's first construct-validity dataset (below). |
| 1998 | {buxton1998} | The Balloon model of blood flow, volume and deoxyhaemoglobin (Buxton, Wong, Frank). The core of DCM's haemodynamic forward model. |
| 2000 | {friston2000balloon}; {friston2000pnas} | The Balloon model brought together with Volterra-kernel descriptions of nonlinear BOLD responses; a Volterra formulation of attentional modulation of V2 to V5 coupling. |
| 2002 | {friston2002bayes} | The estimation engine: an EM implementation of a Gauss-Newton search for the posterior of a deterministic dynamical system, demonstrated on the haemodynamic model. This is the ancestor of `spm_nlsi_GN.m` (file header: copyright 2001 onwards [L3]). |

## 1.2 What DCM was first run on

The 2003 paper [L6] validated DCM in three stages, and the "first run" depends on which you count:

1. **Face validity, on simulated data.** Model systems and simulated data across a range of noise and hyperparameter settings, including deliberate violations of the priors. These were the first inversions reported.
2. **Predictive validity, on real data: single word processing.** One subject, 2 T Siemens Magnetom VISION, gradient-echo EPI, TE 40 ms, TR 1.7 s, 64 x 64 x 16 voxels, 1200 volumes at 3 mm isotropic. The subject heard concrete nouns ("dog", "radio", "mountain", "gate") at 10, 15, 30, 60 and 90 words per minute in 34 s epochs. Preprocessing was done in **SPM99**, smoothing 5 mm. Regions were the first eigenvariate of **4 mm radius spheres** at Talairach coordinates A1 (-50, -26, 8), A2 (-64, -18, 2) and Wernicke's area (-56, -48, 6). The point was reproducibility across contiguous sessions.
3. **Construct validity, on real data: attention to visual motion.** The dataset of {buchel1997}, analysed "from the first subject": 2 T Magnetom VISION, TR 3.22 s, 64 x 64 x 32 voxels at 3 mm, four 100-scan sessions of 10-scan blocks (fixation, attention, no attention, stationary dots). Regions V1, V5, superior parietal cortex (18, -57, 66) and inferior frontal gyrus (54, 18, 30) were taken as **8 mm radius spheres**. The aim was to show DCM reached the same conclusion as the earlier SEM and Volterra analyses: attention increases backward, top-down modulation.

The paper's software note states the methods were implemented in **SPM2** [L6]. Ashburner's history of SPM places DCM in the SPM2 period, when SPM "began to enter its Bayesian period of development" {ashburner2012}.

The attention to visual motion dataset remained the reference DCM dataset: it is the worked example in the SPM manual's DCM chapter [L4] and was reused in "Dynamic causal modelling revisited" in 2019 {friston2019rev}.

What could not be established: whether any internal, unpublished DCM runs predate these. The paper is the earliest public record found.

## 1.3 DCM timeline, 2003 to 2025

| Year | Development | Source |
|---|---|---|
| 2003 | Bilinear deterministic DCM for fMRI: parameters for driving inputs (C), intrinsic coupling (A) and input-dependent modulation (B), inverted by Bayesian estimation. | {friston2003dcm} |
| 2003 | Neural mass model for MEG/EEG, the base of later electrophysiological DCMs. | {david2003} |
| 2004 | Bayes factors for comparing DCMs: model comparison becomes the main inferential tool. | {penny2004} |
| 2006 | DCM for evoked responses in EEG/MEG. | {david2006}; {kiebel2006} |
| 2007 | Variational free energy under the Laplace approximation, the objective DCM maximises. | {friston2007vl} |
| 2007 | Haemodynamic model revised and compared, prompted by Obata et al. 2004. | {stephan2007} |
| 2008 | Two-state DCM: excitatory and inhibitory population per region. | {marreiros2008} |
| 2008 | Nonlinear DCM: gating of a connection by activity in a third region. | {stephan2008} |
| 2008 | DEM, variational treatment of dynamic systems with random fluctuations. | {friston2008dem} |
| 2009 | Random effects Bayesian model selection for groups. | {stephan2009bms} |
| 2009 | DCM for steady-state responses summarised as cross-spectral density, in electrophysiology. This is the conceptual parent of spectral DCM for fMRI. | {moran2009} |
| 2009 | Review of causal modelling with fMRI for a general readership. | {friston2009plos} |
| 2010 | "Ten simple rules for dynamic causal modeling". | {stephan2010} |
| 2010 | Model families and Bayesian model averaging within families. | {penny2010} |
| 2011 | Stochastic DCM for fMRI with generalised filtering, fluctuations on hidden states. Ashburner notes that until this, DCM assumed all responses were evoked by the design. | {li2011}; {ashburner2012} |
| 2011 | Network discovery: scoring many sparse models after inverting one full model. | {friston2011disc} |
| 2011 | Post hoc Bayesian model selection, the direct ancestor of Bayesian model reduction. | {friston2011post} |
| 2011 | "A critical review of the biophysical and statistical foundations", by insiders (Daunizeau, David, Stephan). Notes more than thirty methodological articles by then. | {daunizeau2011} |
| 2012 | DCM for complex-valued data: cross-spectra, coherence and phase delays. Illustrated on subthalamic and pallidal LFPs. The mathematics of complex cross-spectra that spDCM later applies to BOLD. | {friston2012csd} |
| 2012 | Stochastic DCM compared with deterministic DCM. | {daunizeau2012} |
| 2012 | External critique: combinatorial explosion of model space, validity of model selection, model validation. | {lohmann2012} |
| 2013 | Large DCMs using functional connectivity to set priors. | {seghier2013} |
| 2013 | Granger causality and DCM compared, with "distinct and complementary ambitions". | {friston2013gc} |
| 2013 | Ten simple rules written for clinicians. | {kahan2013} |
| 2013 to 2014 | **Spectral DCM for resting-state fMRI** (Section 1.4). | {friston2014spdcm} |
| 2014 | Eigenmodes of functional connectivity equal those of symmetric effective connectivity. | {friston2014nodes} |
| 2015 | Construct validation of spDCM against stochastic DCM, on the DMN. | {razi2015} |
| 2015 | Physiologically informed DCM: a revised neurovascular and haemodynamic model. | {havlicek2015} |
| 2016 | **Parametric empirical Bayes (PEB) and Bayesian model reduction (BMR)** for group DCM: group effects in seconds. First shipped in the SPM12 update r6470, 3 June 2015; absent from SPM12's first release [W6]. | {friston2016peb} |
| 2017 | Regression DCM (rDCM): linear DCM in the frequency domain recast as Bayesian linear regression, for whole-brain networks. | {frassle2017} |
| 2017 | Large-scale spDCM with dozens of nodes, using functional connectivity priors. | {razi2017} |
| 2019 | DCM revisited: the canonical microcircuit neural mass model replaces the Taylor approximation, again on the attention to motion data. | {friston2019rev} |
| 2019 | Two-part tutorial: first-level DCM for fMRI, then PEB. | {zeidman2019a}; {zeidman2019b} |
| 2020 | Sparse DCM for whole-brain resting-state effective connectivity. | {prando2020} |
| 2021 | rDCM on a 7 T motor task, more than 200 regions and 40,000 connections. | {frassle2021rdcm} |
| 2021 | TAPAS, an open-source package for translational neuromodeling and computational psychiatry [that it houses rDCM: UNVERIFIED from the abstract]. | {frassle2021tapas} |
| 2023 | Primer on Variational Laplace, "introduced 15 years ago". | {zeidman2023} |
| 2024 | Didactic introduction to spDCM, described as "currently the most widely applied DCM variant for resting-state functional MRI". | {novelli2024} |
| 2025 | SPM 25 released, with a software paper in the Journal of Open Source Software. The version examined here is 25.01.02, dated 23 January 2025 [L1]. | {tierney2025} |

## 1.4 When spectral DCM came about

**Authors.** Karl J. Friston, Joshua Kahan, Bharat Biswal and Adeel Razi, "A DCM for resting state fMRI" {friston2014spdcm}. Biswal is the author of the 1995 paper that founded resting-state functional connectivity {biswal1995}, which links the two lineages.

**Dates.**

| Date | Event | Source |
|---|---|---|
| 2009 | Cross-spectral DCM for steady-state electrophysiology. | {moran2009} |
| July 2011 online, January 2012 in print | Complex cross-spectra and phase delays in DCM. | {friston2012csd} |
| 2013 | Copyright year in the header of `spm_dcm_fmri_csd.m` in SPM25 (the same file in SPM12's first release says 2008, so header years are not reliable dates). | [L2]; [W6] |
| 15 December 2013 | First publication of the spDCM paper (Europe PMC first publication date; PMID 24345387). | {friston2014spdcm} |
| July 2014 | Print issue, *NeuroImage* 94:396-407. | {friston2014spdcm} |
| 1 October 2014 | SPM12 released [W1]. | [W1] |
| November 2014 online, February 2015 in print | Construct validation. | {razi2015} |

**What it is, in the authors' words.** The 2014 abstract describes a DCM for resting-state time series "based upon observed functional connectivity, as measured by the cross spectra among different brain regions", generated by "a deterministic model" of coupled neuronal fluctuations. It "finds the best effective connectivity among hidden neuronal states that explains the observed functional connectivity among haemodynamic responses" {friston2014spdcm}. Razi et al. add the distinguishing feature: spDCM parameterises neuronal fluctuations "using scale free (i.e., power law) forms, rendering the stochastic model of neuronal activity deterministic", and in their simulations it was more accurate and more sensitive to group differences than stochastic DCM {razi2015}. The SPM manual states the default frequencies "range from 1/128 Hz to 0.1 Hz in 32 evenly spaced frequency bins" [L4].

**First real-data application.** The 2014 paper established face validity with simulations and promised construct validity against stochastic DCM and predictive validity in Parkinson's and Huntington's disease {friston2014spdcm}. The first real-data comparison was Razi et al. 2015, on the default mode network in "real resting state fMRI data (from an open access resource)" {razi2015}. The SPM manual identifies that resource: one exemplar subject from the 1000 Functional Connectomes project, preprocessed in SPM12, with four 8 mm spheres at **PCC [0 -52 26], mPFC [3 54 -2], LIPC [-50 -63 32], RIPC [48 -69 35]** [L4]. 

**The first release that shipped spDCM: SPM12**, verified 28 September 2026. The SPM12 release notes list "Spectral DCM for resting state fMRI" as "a new method" citing the 2014 paper [W5]. In the official release history [W6], `spm_dcm_fmri_csd.m` is present in SPM12's first public release (r6225, 1 October 2014) and absent from SPM8's final update (r6313, dated 23 January 2015). An SPM12 beta was not inspected, because it is not in that history.

**DMN effective connectivity before and after spDCM.**

| Year | Study | Method | Note |
|---|---|---|---|
| 2014 (online 2013) | {di2014} | Deterministic DCM with low-frequency Fourier series (0.01 to 0.08 Hz) as driving inputs. | Model comparison favoured mPFC to PCC, and bilateral inferior parietal to PCC and mPFC. |
| 2015 | {razi2015} | spDCM versus stochastic DCM. | First real-data spDCM on the DMN. |
| 2016 | {sharaev2016} | spDCM on four DMN nodes. | Calls the lateral nodes "intraparietal cortex", where the SPM manual's LIPC/RIPC labels are usually read as inferior parietal. ANALYSIS: same abbreviation, different anatomical claim; check before citing either as your node definition. |
| 2018 | {almgren2018} | Multi-site, longitudinal spDCM of the core DMN. | The main test-retest reliability study for spDCM, the best available guide to how repeatable its estimates are. |
| 2024 | {novelli2024} | Didactic account. | Relates spDCM parameters to zero-lag correlations. |

## 1.5 The strongest case against DCM, and the alternatives

A history written from inside one school reads as progress. The strongest case for the other side:

- **Lohmann et al. (2012)** argued that DCM "can be challenged on several grounds": the number of possible models explodes combinatorially, Bayesian model selection among a hand-picked subset does not guarantee the true model is in the set, and model validation is weak {lohmann2012}. Several of these points are answered procedurally by later tools (network discovery, BMR, PEB), but the core point, that inference is conditional on the model space you chose, is not refuted by them (ANALYSIS).
- **Insider critique.** Daunizeau, David and Stephan reviewed the biophysical and statistical foundations critically in 2011 {daunizeau2011}.
- **Simulation benchmarks.** Smith et al. (2011) simulated realistic fMRI networks and found "correlation-based approaches can be quite successful", "lag-based approaches perform very poorly", and "accurate estimation of connection directionality is more difficult to achieve" {smith2011}. DCM was not in their comparison: the full text has a section titled "Not tested: DCM and SEM", giving two reasons (neither can search the full range of network topologies, and established DCM needs input timings that resting data lack); DCM's forward model was used only to generate the simulations {smith2011}. Do not cite Smith 2011 as a test of DCM.
- **Causal discovery.** Ramsey et al. (2010) set out problems any causal search on fMRI faces (indirect measurement, feedback, multiple subjects, nonlinearity) {ramsey2010}; Sanchez-Romero et al. (2019) assessed feedforward and feedback estimation methods {sanchez2019}.
- **Granger causality.** Granger causality mapping needs no pre-specified model {roebroeck2005}. Friston et al. (2013) frame GC and DCM as complementary {friston2013gc}; Seth, Barrett and Barnett defend GC's use in neuroimaging {seth2015}.
- **Other whole-brain effective connectivity.** The multivariate Ornstein-Uhlenbeck approach fits covariances with a Lyapunov optimisation {gilson2016}; rDCM {frassle2017} and sparse DCM {prando2020} trade biophysical detail for scale.

What would change the conclusion that spDCM is a reasonable choice for a four-node DMN (ANALYSIS): evidence that its group-level estimates are no more reliable than a correlation-based or MOU estimate on the same data. Almgren et al. (2018) is the paper to read for that question.

# Part 2. Functional MRI

## 2.1 From blood flow to BOLD

| Year | Event | Who | Source |
|---|---|---|---|
| 1890 | Regulation of brain blood supply linked to functional activity. | C.S. Roy and C.S. Sherrington | {roy1890} |
| 1936 | Magnetic properties of haemoglobin, oxyhaemoglobin and carbonmonoxyhaemoglobin. The physical basis of BOLD: deoxyhaemoglobin is paramagnetic (the property Ogawa later exploited). | Linus Pauling and Charles Coryell | {pauling1936}; {ogawa1990a} |
| 1946 | Nuclear magnetic resonance demonstrated independently. | F. Bloch; E.M. Purcell, H.C. Torrey, R.V. Pound | {bloch1946}; {purcell1946} |
| 1971 | NMR relaxation distinguishes tumour from normal tissue. | Raymond Damadian | {damadian1971} |
| 1973 | Image formation by induced local interactions (field gradients): the first MR imaging paper. | P.C. Lauterbur | {lauterbur1973} |
| 1973 | "NMR diffraction in solids", spatial encoding. | P. Mansfield and P.K. Grannell | {mansfield1973} |
| 1975 | NMR Fourier zeugmatography, the basis of modern Fourier encoding. | Anil Kumar, Dieter Welti, Richard Ernst | {kumar1975} |
| 1977 | Multi-planar image formation using spin echoes: echo-planar imaging (EPI), the sequence nearly all fMRI uses. | P. Mansfield | {mansfield1977} |
| 1982 | T2 of blood depends on haemoglobin oxygenation, quadratically on field strength. | Keith Thulborn et al. | {thulborn1982} |
| 1986 | During stimulation, blood flow rises about 29% while oxygen metabolism rises about 5%: the uncoupling that makes BOLD positive. | P.T. Fox and M.E. Raichle | {fox1986} |
| 1988 | Nonoxidative glucose consumption during activity. | Fox, Raichle, Mintun, Dence | {fox1988} |
| 1990 | **BOLD contrast named and shown** in rodent brain: "blood oxygenation level-dependent (BOLD) contrast". | S. Ogawa, T.M. Lee et al. (Bell Laboratories [affiliation UNVERIFIED]) | {ogawa1990a}; {ogawa1990b}; {ogawa1990c} |
| 1991 | First functional MR maps of human task activation, by blood volume with an injected contrast agent: +32% in V1, n = 7. | J.W. Belliveau et al. | {belliveau1991} |
| 1991 | EPI time course of cat brain oxygenation changes; EPI review in *Science*. | Robert Turner et al.; Michael K. Stehling, Turner, Mansfield | {turner1991}; {stehling1991} |
| May 1991 | The first human BOLD experiment at MGH, reconstructed by its lead author. | K.K. Kwong | {kwong2012} |
| June 1992 | Human BOLD (gradient echo) and flow (inversion recovery) maps during visual and motor stimulation. | K.K. Kwong et al. | {kwong1992} |
| June 1992 | Gradient-echo EPI signal increase of 4.3% during task activation. | Peter Bandettini et al. | {bandettini1992} |
| July 1992 | 5 to 20% signal increase in human V1 at 4 T. | S. Ogawa et al. | {ogawa1992} |
| 2003 | Nobel Prize in Physiology or Medicine to Paul C. Lauterbur and Sir Peter Mansfield "for their discoveries concerning magnetic resonance imaging". | | [W2] |

The priority dispute over who invented MRI, and Damadian's exclusion from the 2003 prize, is well known [UNVERIFIED]; only these were verified here: the 1971 paper and the prize citation. First-person accounts of the 1990 to 1992 period are collected in the 2012 *NeuroImage* special issue "Twenty years of functional MRI: the science and the stories", 103 papers with "overlapping, complementary, yet sometimes contradictory accounts" {bandettini2012}, including Ogawa's own {ogawa2012}.

## 2.2 Resting state and the default mode network

| Year | Event | Source |
|---|---|---|
| 1995 | 512 EPI images every 250 ms at rest: low-frequency (below 0.1 Hz) fluctuations correlate across motor cortex. The founding resting-state functional connectivity paper. | {biswal1995} |
| 1997 | Reanalysis of nine PET studies: consistent task-induced decreases in posterior cingulate/precuneus, inferior parietal and medial frontal cortex. | {shulman1997} |
| 1998 | Independent component analysis of fMRI. | {mckeown1998} |
| 2001 | "A default mode of brain function": a baseline defined by the uniform oxygen extraction fraction at rest. | {raichle2001} |
| 2001 | Simultaneous recording in monkey: local field potentials, not spiking, best predict the BOLD response. | {logothetis2001} |
| 2003 | Resting-state network analysis of the default mode hypothesis (PCC and ventral ACC seeds). | {greicius2003} |
| 2005 | Intrinsically anticorrelated task-positive and task-negative networks. | {fox2005} |
| 2005 to 2006 | ICA-based resting-state networks consistent across subjects. | {beckmann2005}; {damoiseaux2006} |
| 2004 and 2007 | Regional homogeneity (ReHo) and amplitude of low-frequency fluctuation (ALFF), from Yufeng Zang and colleagues. | {zang2004}; {zang2007} |
| 2008 | "The brain's default network" review. | {buckner2008} |
| 2009 | Resting networks correspond to task activation networks. | {smith2009} |
| 2010 | 1000 Functional Connectomes Project, pooled open resting data (the source of the spDCM example subject). | {biswal2010} |
| 2010 | Time-frequency dynamics of resting connectivity; dynamic FC. | {chang2010}; {hutchison2013} |

## 2.3 Faster acquisition and big open data

| Year | Event | Source |
|---|---|---|
| 1999 | SENSE parallel imaging. | {pruessmann1999} |
| 2001 | Simultaneous multi-slice excitation separated by coil arrays. | {larkman2001} |
| 2002 | GRAPPA parallel imaging. | {griswold2002} |
| 2010 | Multiplexed and multiband EPI for sub-second whole-brain fMRI. | {feinberg2010}; {moeller2010} |
| 2012 | Blipped-CAIPI simultaneous multi-slice EPI. | {setsompop2012} |
| 2013 | WU-Minn Human Connectome Project overview. | {vanessen2013} |
| 2013 | OpenfMRI. | {poldrack2013} |
| 2016 | **UCLA Consortium for Neuropsychiatric Phenomics dataset (ds000030)**: 130 healthy, 50 schizophrenia, 49 bipolar, 43 ADHD; task, resting, structural and diffusion MRI; shared on OpenfMRI in BIDS. | {poldrack2016} |
| 2017 | Preprocessed CNP release: 265 participants, native, MNI and surface spaces with confound regressors. | {gorgolewski2017} |
| 2021 | OpenNeuro, the successor archive (more than 600 datasets at the time). | {markiewicz2021} |

## 2.4 Reliability reckonings

| Year | Event | Source |
|---|---|---|
| 2016 | "Cluster failure": 3 million random group analyses; parametric clusterwise inference in SPM, FSL and AFNI invalid at nominal 5%. | {eklund2016} |
| 2017 | "Scanning the horizon": transparency and reproducibility. | {poldrack2017} |
| 2020 | 70 teams, one dataset, 9 hypotheses: no two workflows identical, sizeable variation in results. | {botvinik2020} |
| 2022 | Brain-wide association studies need thousands of individuals; median study size about 25. | {marek2022} |

# Part 3. fMRI processing

## 3.1 SPM, version by version

SPM (statistical parametric mapping) is the software in which DCM is distributed. Ashburner's history {ashburner2012} and the SPM software page [W1] give:

| Version | Date | What changed | Source |
|---|---|---|---|
| SPM91 ("SPMclassic") | around 1991 | Written by Karl Friston in MATLAB at the MRC Cyclotron Unit, Hammersmith Hospital, for PET; 33,500 lines. | {ashburner2012}; {friston1991} |
| SPM94 | 1994 | Complete rewrite, 33,500 lines reduced to 5,700; the GLM paper appeared the same year. | {ashburner2012}; {friston1994spm} |
| SPM95 | 1995 | First fMRI-specific developments; slice-wise nonlinear normalisation. | {ashburner2012}; {friston1995ts}; {worsley1995}; {friston1995reg} |
| SPM96 | 1996 | Group moves to 12 Queen Square; fully 3D nonlinear normalisation; fMRI framework revisited. | {ashburner2012}; {friston1996mov} |
| SPM99 | January 2000 | Voxel-wise GLM for fMRI continues; Linux and Windows support. The version used to preprocess DCM's first real dataset. | [W1]; {ashburner2012}; [L6] |
| SPM2 | 2003 | "The beginning of the end of the frequentist era": Bayesian methods, **DCM**, a DICOM converter. | [W1]; {ashburner2012} |
| SPM5 | December 2005 | Batch interface, typeset manual, EEG/MEG focus; unified segmentation from this era. | [W1]; {ashburner2012}; {ashburner2005} |
| SPM8 | April 2009 | Spatial priors for Bayesian fMRI extended to fully 3D. | [W1]; {ashburner2012} |
| SPM12 | 1 October 2014 (last updated 13 January 2020) | Spectral DCM is in its first release (r6225); PEB and BMR arrive in update r6470, June 2015 (see 1.4). | [W1]; [W5]; [W6] |
| SPM25 | 2025 (25.01.02, 23 January 2025) | Current; open-source development model, JOSS paper. | {tierney2025}; [L1] |

## 3.2 Processing and denoising timeline

| Year | Method or tool | Source |
|---|---|---|
| 1995 | Field-map correction of EPI geometric distortion. | {jezzard1995} |
| 1996 | AFNI (Robert Cox). | {cox1996}; {cox2012} |
| 1996 | Movement-related effects in fMRI time series. | {friston1996mov} |
| 1996 | Linear systems analysis of the BOLD response. | {boynton1996} |
| 1996 to 1998 | Event-related fMRI. | {buckner1996}; {josephs1997}; {friston1998erf} |
| 1999 | Cortical surface reconstruction, the core of FreeSurfer. | {dale1999}; {fischl2012} |
| 1999 | Deconvolution of the haemodynamic impulse response. | {glover1999} |
| 2000 | **RETROICOR**: Fourier regressors from cardiac and respiratory phase. | {glover2000} |
| 2001 to 2002 | FLIRT and MCFLIRT registration and motion correction (FSL). | {jenkinson2001}; {jenkinson2002} |
| 2001 | Temporal autocorrelation (prewhitening) in FSL. | {woolrich2001} |
| 2002 | fmristat general statistical analysis. | {worsley2002} |
| 2003 | Susceptibility distortion correction from reversed phase-encode pairs (topup). | {andersson2003} |
| 2004 | FSL described as a package. | {smith2004}; {jenkinson2012} |
| 2005 | Unified segmentation. | {ashburner2005} |
| 2006 | Respiration volume per time regressors. | {birn2006} |
| 2007 | **CompCor**: principal components from white matter and CSF as nuisance regressors. | {behzadi2007} |
| 2007 | DARTEL diffeomorphic registration. | {ashburner2007} |
| 2008 | Symmetric normalisation (SyN), the basis of ANTs registration. | {avants2008} |
| 2009 | Boundary-based registration of EPI to anatomy. | {greve2009} |
| 2009 | Global signal regression and anticorrelations. | {murphy2009} |
| 2010 | DPARSF resting-state pipeline built on SPM and REST (Yan et al.). | {yan2010} |
| 2011 | Nipype, Python workflow framework. | {gorgolewski2011} |
| 2011 | Slice-timing effects and correction. | {sladky2011} |
| 2012 | **The head-motion crisis**: motion produces "systematic but spurious correlation structures". | {power2012}; {vandijk2012}; {satterthwaite2012} |
| 2012 | Multi-echo ICA to separate BOLD from non-BOLD. | {kundu2012} |
| 2012 | CONN toolbox. | {whitfield2012} |
| 2013 | HCP minimal preprocessing pipelines. | {glasser2013} |
| 2013 | 36-parameter confound model. | {satterthwaite2013} |
| 2014 | Scrubbing and motion artefact methods; ICA-FIX. | {power2014}; {salimi2014}; {griffanti2014} |
| 2014 | Nilearn (machine learning for neuroimaging with scikit-learn). | {abraham2014} |
| 2014 | MSM surface registration. | {robinson2014} |
| 2015 | ICA-AROMA automatic motion component removal. | {pruim2015} |
| 2016 | BIDS data standard. | {gorgolewski2016} |
| 2017 | PhysIO toolbox (TAPAS): RETROICOR, RVT, heart rate variability. | {kasper2017} |
| 2017 to 2018 | Benchmarks of 14 confound regression strategies in 393 youths; further evaluation. | {ciric2017}; {parkes2018} |
| 2019 (online December 2018) | **fMRIPrep**, analysis-agnostic robust preprocessing. | {esteban2019} |
| 2022 | TemplateFlow registry of templates and atlases. | {ciric2022} |

# Part 4. Atlases and templates

Two kinds of object are routinely called "atlas" (ANALYSIS, following {evans2012}): a **template** (a reference brain that defines a coordinate space, such as MNI152) and a **parcellation or label atlas** (named regions drawn in some template's space, such as AAL). A coordinate only means something relative to the template it was defined in.

## 4.1 Histological and stereotactic foundations

| Year | Atlas | Makers | Basis | Source |
|---|---|---|---|---|
| 1909 | Brodmann areas | Korbinian Brodmann | Cytoarchitecture of one hemisphere per species [basis detail UNVERIFIED] | English translation {garey1999} |
| 1925 | Cytoarchitecture of the adult cortex | Constantin von Economo and Georg Koskinas | Cytoarchitecture | English translation {triarhou2009} |
| 1988 | Co-planar stereotaxic atlas of the human brain | Jean Talairach and Pierre Tournoux | One post-mortem brain, defining the AC-PC coordinate system [single-brain detail UNVERIFIED] | Cited in {ashburner2012}; digitised by {lancaster2000} |
| 1997 to 2000 | Talairach Daemon: automated labels from the 1988 atlas | Jack Lancaster et al. | Digitised 1988 atlas | {lancaster2000} |

## 4.2 MRI templates: the coordinate spaces

| Year | Template | Makers | Construction | Source |
|---|---|---|---|---|
| 1993 | MNI305 | A.C. Evans et al., Montreal Neurological Institute | Average of 305 T1-weighted scans registered to Talairach space | {evans1993}; {collins1994}; [W3] |
| 1995 to 2001 | ICBM probabilistic atlas and reference system; ICBM152 linear | John C. Mazziotta et al. (ICBM consortium, begun 1992) | Unbiased average of 152 T1 scans | {mazziotta1995}; {mazziotta2001}; [W3] |
| 1998 | Colin27 | Colin Holmes et al. | 27 scans of one individual, registered and averaged | {holmes1998}; [W3] |
| 2006 | Symmetric atlasing | Grabner et al. | Symmetric model-based templates | {grabner2006} |
| 2009 to 2011 | MNI ICBM 2009 nonlinear (a, b, c; symmetric and asymmetric), plus paediatric templates | Vladimir Fonov et al. | Unbiased nonlinear averages | {fonov2009}; {fonov2011}; [W3] |
| 2005 | PALS-B12 surface atlas | David Van Essen | 12 adults, surface-based | {vanessen2005} |
| 2012 | fs_LR hemisphere-symmetric surface (Conte69) | Van Essen et al. | Hybrid of FreeSurfer fsaverage | {vanessen2012} |

The Talairach and MNI spaces disagree: Brett et al. set out the localisation problem {brett2002}, and Lancaster et al. found MNI (ICBM-152) brains "consistently larger, oriented more nose down", with disparity above 1 cm in some anterior areas {lancaster2007}.

## 4.3 Anatomical label atlases

| Year | Atlas | Makers | Basis | Size | Source |
|---|---|---|---|---|---|
| 2002 | AAL | N. Tzourio-Mazoyer et al. | Manual parcellation of the MNI single-subject high-resolution brain (the Colin27 subject [equivalence UNVERIFIED]) | 90 volumes (45 per hemisphere) in the abstract | {tzourio2002} |
| 2015 | AAL2 | Edmund T. Rolls, Marc Joliot, Nathalie Tzourio-Mazoyer | New orbitofrontal parcellation | | {rolls2015} |
| 2020 | AAL3 | Rolls et al. | 26 new areas incl. 15 thalamic parts, nucleus accumbens, substantia nigra, VTA, red nucleus, locus coeruleus, raphe | | {rolls2020} |
| 2004 | FreeSurfer automatic cortical labelling | B. Fischl | Probabilistic labelling on the surface | | {fischl2004} |
| 2005 to 2007 | Harvard-Oxford cortical and subcortical (FSL) | Harvard Center for Morphometric Analysis | 21 male and 16 female adults, segmented, affine to MNI152, combined into probability maps | | [W4]; {makris2006}; {frazier2005}; {desikan2006}; {goldstein2007} |
| 2005 | SPM Anatomy toolbox (probabilistic cytoarchitectonic maps) | Simon Eickhoff et al. | Post-mortem cytoarchitecture | | {eickhoff2005} |
| 2006 | Desikan-Killiany | Rahul Desikan et al. | 40 scans, gyral | 34 ROIs per hemisphere | {desikan2006} |
| 2010 | Destrieux | Christophe Destrieux et al. | Sulco-gyral, standard nomenclature | | {destrieux2010} |
| 2012 | DKT (Mindboggle-101) | Arno Klein and Jason Tourville | 101 manually labelled brains | | {klein2012} |
| 2012 | Neuromorphometrics labels (shipped in SPM) | Neuromorphometrics; MICCAI 2012 multi-atlas challenge | Maximum-probability labels from OASIS scans, CC BY-NC | | [L5] |
| 2012 | Allen Human Brain Atlas | Michael Hawrylycz et al. | Transcriptome of about 900 subdivisions in two brains | | {hawrylycz2012} |
| 2016 | Allen cellular-resolution reference atlas | Song-Lin Ding et al. | One adult female brain, MRI plus histology | 862 structures | {ding2016} |
| 2013 | BigBrain | Katrin Amunts et al. | 7,404 histological sections at 20 micrometres | | {amunts2013} |
| 2020 | Julich-Brain | Amunts, Mohlberg, Bludau, Zilles | Probabilistic cytoarchitectonic maps of cortex and nuclei | | {amunts2020} |

## 4.4 Subcortical, cerebellar and brainstem atlases

| Year | Atlas | Makers | Basis | Source |
|---|---|---|---|---|
| 2006 | SUIT cerebellum and brainstem template | Jörn Diedrichsen | 20 young adults, cross-validated on 16 | {diedrichsen2006} |
| 2009 | Probabilistic cerebellar lobules in MNI152 | Diedrichsen et al. | 20 participants | {diedrichsen2009} |
| 2010 | Mean 3D thalamus atlas | Axel Krauth et al. | Multiple histological datasets; widely distributed as the "Morel" thalamus [naming UNVERIFIED] | {krauth2010} |
| 2011 | Cerebellum by intrinsic connectivity | Randy Buckner et al. | 1,000 subjects | {buckner2011} |
| 2012 | Striatum by intrinsic connectivity | Eun Young Choi et al. | 1,000 subjects | {choi2012} |
| 2015 | Brainstem nuclei template (basis of the Brainstem Navigator) | Marta Bianciardi et al. | 7 T multi-contrast EPI | {bianciardi2015} |
| 2018 | CIT168 subcortical nuclei | Wolfgang Pauli, Amanda Nili, J. Michael Tyszka | 168 adults aged 22 to 35 | {pauli2018} |
| 2018 | DISTAL deep brain stimulation atlas | Siobhan Ewert et al. | Template segmentation, histology, connectivity | {ewert2018} |
| 2018 | Thalamic nuclei (FreeSurfer) | Juan Eugenio Iglesias et al. | 26 nuclei from 12 thalami of 6 autopsy samples | {iglesias2018} |
| 2020 | Melbourne Subcortex Atlas | Ye Tian et al. | fMRI gradients, 4 scales, 27 new bilateral regions at the finest | {tian2020} |

## 4.5 Functional and multimodal parcellations

| Year | Parcellation | Makers | Basis | Size | Source |
|---|---|---|---|---|---|
| 2002 | BrainMap database | Peter Fox and Jack Lancaster | Coordinate meta-analysis | | {foxlancaster2002} |
| 2009 | Resting networks matched to task networks | Stephen Smith et al. | ICA | | {smith2009} |
| 2010 | Dosenbach ROIs | Nico Dosenbach et al. | fcMRI, maturity prediction | | {dosenbach2010} |
| 2011 | Yeo networks | B.T. Thomas Yeo et al. | 1,000 subjects, surface clustering | 7 and 17 networks [counts UNVERIFIED from abstract] | {yeo2011} |
| 2011 | Power ROIs | Jonathan Power et al. | Resting-state graphs | 264 areas | {power2011} |
| 2011 | Neurosynth | Tal Yarkoni et al. | Automated meta-analysis | | {yarkoni2011} |
| 2012 | Craddock | R. Cameron Craddock et al. | Spatially constrained spectral clustering | | {craddock2012} |
| 2013 | Shen | X. Shen et al. | Groupwise graph parcellation, 79 volunteers | 100, 200, 300 | {shen2013} |
| 2016 | Gordon | Evan Gordon et al. | RSFC boundary mapping | 333 parcels | {gordon2016}; {seitzman2020} |
| 2016 | **HCP-MMP1.0** (Glasser) | Matthew Glasser et al. | Multimodal MRI, 210 adults | 180 areas per hemisphere, 97 new | {glasser2016} |
| 2016 | Brainnetome | Lingzhong Fan et al. (Institute of Automation, Chinese Academy of Sciences [affiliation UNVERIFIED]) | Connectivity-based | 210 cortical + 36 subcortical | {fan2016} |
| 2018 | Schaefer | Alexander Schaefer et al. | Gradient-weighted Markov random field, 1,489 participants | multiresolution (100 to 1,000 [UNVERIFIED from abstract]) | {schaefer2018} |
| 2019 | Individual-specific networks (MS-HBM) | Ru Kong et al. | Hierarchical Bayesian | | {kong2019} |
| 2020 | Seitzman | Benjamin Seitzman et al. | Power 264 extended to subcortex and cerebellum | | {seitzman2020} |
| 2020 | DiFuMo | Kamalaker Dadi et al. | Dictionary learning on 2.4 TB of fMRI | 64 to 1,024 modes | {dadi2020} |

Reviews that compare these: the atlas concordance problem {bohland2009}; imaging-based parcellations {eickhoff2018}; a systematic comparison of cortical parcellation methods {arslan2018}; templates and atlases {evans2012}.

# Part 5. Master timeline

All four strands in one chronology. Tags: [P] physics and physiology, [F] fMRI, [S] software and processing, [A] atlas or template, [D] DCM.

| Year | Tag | Event |
|---|---|---|
| 1890 | P | Roy and Sherrington link brain blood supply to function {roy1890} |
| 1909 | A | Brodmann's cytoarchitectonic areas {garey1999} |
| 1925 | A | von Economo and Koskinas cytoarchitecture {triarhou2009} |
| 1936 | P | Pauling and Coryell, magnetic properties of haemoglobin {pauling1936} |
| 1946 | P | NMR: Bloch; Purcell, Torrey, Pound {bloch1946}; {purcell1946} |
| 1971 | P | Damadian, NMR tumour detection {damadian1971} |
| 1973 | P | Lauterbur, first MR image; Mansfield and Grannell, spatial encoding {lauterbur1973}; {mansfield1973} |
| 1975 | P | Kumar, Welti, Ernst, Fourier imaging {kumar1975} |
| 1977 | P | Mansfield, echo-planar imaging {mansfield1977} |
| 1982 | P | Thulborn, blood T2 depends on oxygenation {thulborn1982} |
| 1986 | P | Fox and Raichle, flow and metabolism uncouple {fox1986} |
| 1988 | A | Talairach and Tournoux co-planar atlas (via {ashburner2012}) |
| 1989 | D | Aertsen et al., neuronal correlation dynamics {aertsen1989} |
| 1990 | F | Ogawa names BOLD contrast {ogawa1990a} |
| ~1991 | S | SPM91 written by Friston for PET {ashburner2012} |
| 1991 | F | Belliveau, first functional MR maps (contrast agent) {belliveau1991} |
| May 1991 | F | First human BOLD experiment at MGH {kwong2012} |
| 1992 | F | Human BOLD papers: Kwong, Bandettini, Ogawa {kwong1992}; {bandettini1992}; {ogawa1992} |
| 1992 | A | ICBM programme begins {mazziotta2001} |
| 1993 | A | MNI305 template {evans1993} |
| 1994 | D | Functional versus effective connectivity; SEM {friston1994fc}; {mcintosh1994} |
| 1994 | S | SPM94 and the GLM {friston1994spm} |
| 1995 | F | Biswal, resting-state functional connectivity {biswal1995} |
| 1995 | S | SPM95, first fMRI-specific SPM {ashburner2012} |
| 1996 | S | AFNI {cox1996}; SPM96 |
| 1997 | D | PPI {friston1997ppi}; SEM of attention to motion {buchel1997} |
| 1997 | F | Task-induced deactivations (Shulman) {shulman1997} |
| 1998 | D | Balloon model {buxton1998} |
| 1998 | A | Colin27 {holmes1998} |
| 1999 | S | FreeSurfer surface reconstruction {dale1999} |
| Jan 2000 | S | SPM99 [W1] |
| 2000 | S | RETROICOR {glover2000} |
| 2000 | D | Balloon model plus Volterra kernels {friston2000balloon} |
| 2001 | F | Default mode of brain function {raichle2001}; LFP basis of BOLD {logothetis2001} |
| 2001 | A | ICBM152 reference system {mazziotta2001} |
| 2002 | A | AAL {tzourio2002}; Talairach/MNI problem {brett2002} |
| 2002 | D | Bayesian estimation of dynamical systems {friston2002bayes} |
| 2003 | D | **DCM introduced**, implemented in SPM2 {friston2003dcm} |
| 2003 | F | DMN functional connectivity {greicius2003} |
| 2003 | S | SPM2 [W1] |
| 2004 | D | Comparing DCMs {penny2004} |
| 2004 | S | FSL {smith2004} |
| Dec 2005 | S | SPM5 [W1]; unified segmentation {ashburner2005} |
| 2006 | D | DCM for EEG/MEG {david2006} |
| 2006 | A | Desikan-Killiany {desikan2006}; SUIT {diedrichsen2006} |
| 2007 | S | CompCor {behzadi2007} |
| 2008 | D | Two-state and nonlinear DCM {marreiros2008}; {stephan2008} |
| 2009 | D | Group random-effects BMS {stephan2009bms}; cross-spectral DCM for electrophysiology {moran2009} |
| Apr 2009 | S | SPM8 [W1] |
| 2009 | A | ICBM 2009 nonlinear templates {fonov2009} |
| 2010 | F | 1000 Functional Connectomes {biswal2010} |
| 2010 | A | Destrieux {destrieux2010}; Krauth thalamus {krauth2010} |
| 2011 | D | Stochastic DCM {li2011}; network discovery {friston2011disc} |
| 2011 | A | Yeo networks {yeo2011}; Power 264 {power2011} |
| 2012 | D | Complex cross-spectral DCM {friston2012csd}; critique {lohmann2012} |
| 2012 | S | Motion artefact crisis {power2012} |
| 2013 | A | BigBrain {amunts2013}; Shen {shen2013} |
| Dec 2013 | D | **Spectral DCM published online** {friston2014spdcm} |
| Oct 2014 | S | SPM12 [W1] |
| 2015 | D | spDCM construct validation on the DMN {razi2015} |
| 2015 | S | ICA-AROMA {pruim2015} |
| 2015 | A | Bianciardi brainstem template {bianciardi2015} |
| 2016 | D | PEB and BMR {friston2016peb} |
| 2016 | F | ds000030 released {poldrack2016}; cluster failure {eklund2016} |
| 2016 | S | BIDS {gorgolewski2016} |
| 2016 | A | HCP-MMP {glasser2016}; Brainnetome {fan2016}; Gordon {gordon2016} |
| 2017 | D | rDCM {frassle2017}; large-scale spDCM {razi2017} |
| 2017 | S | PhysIO {kasper2017} |
| 2018 | D | spDCM test-retest reliability {almgren2018} |
| 2018 | A | Schaefer {schaefer2018}; CIT168 {pauli2018} |
| 2019 | S | fMRIPrep {esteban2019} |
| 2019 | D | DCM revisited; tutorial {friston2019rev}; {zeidman2019a} |
| 2020 | A | AAL3 {rolls2020}; Julich-Brain {amunts2020}; Melbourne subcortex {tian2020} |
| 2020 | D | Sparse DCM {prando2020} |
| 2021 | D | TAPAS {frassle2021tapas} |
| 2022 | S | TemplateFlow {ciric2022} |
| 2024 | D | Didactic spDCM {novelli2024} |
| 2025 | S | SPM25 {tierney2025} |

# Part 6. What the history means for a new study

Everything in this part is ANALYSIS: inferences from the history above, not claims made by the sources.

1. **The 8 mm sphere is a convention, not a tested optimum.** The first DCM paper used 4 mm spheres for the auditory data and 8 mm spheres for the attention data [L6]; the SPM spectral DCM chapter uses 8 mm [L4]. No source checked here shows that 8 mm suits a small nucleus.
2. **The default mode coordinates in the SPM manual come from one person's scan.** They belong to one 1000 Functional Connectomes subject preprocessed in SPM12 [L4]. They are in SPM's MNI space, not in fMRIPrep's MNI152NLin2009cAsym. A study that uses them with other preprocessing should say so.
3. **Do not mix Talairach and MNI coordinates.** The first DCM paper reported Talairach coordinates [L6]. The difference from MNI can exceed 1 cm in some anterior areas {lancaster2007}.
4. **Evidence on the repeatability of spectral DCM is thin.** The studies found here are simulations {friston2014spdcm}, one comparison in one person's default mode network {razi2015}, and one multi-site test-retest study {almgren2018}. Test any group difference on people left out of the model, and against shuffled labels.
5. **The main denoising evidence came after DCM.** Head movement was shown to distort connectivity in 2012 {power2012}, and cleaning methods were compared in 2017 {ciric2017}, both after DCM was designed. Report the cleaning model as part of the analysis.
6. **Atlases differ in licence as well as in borders.** For example, the Neuromorphometrics labels supplied with SPM are for non-commercial use [L5]. Check the terms before sharing masks or coordinates.
7. **Small groups give exploratory results.** Marek and colleagues argue that brain-wide association studies need thousands of people {marek2022}.

# Limits

**Settled on 28 September 2026:** the first SPM release to ship spDCM (SPM12, section 1.4) and whether Smith 2011 included DCM (it did not, section 1.5).

**Could not be verified.** Talairach 1967 (not included in the tables for that reason); Brodmann's single-hemisphere method detail; Talairach 1988 single-brain detail; the Yeo 7/17 and Schaefer 100 to 1,000 counts (widely stated, but absent from the abstracts retrieved); Ogawa's and Fan's affiliations; the Morel naming of the Krauth atlas; the MRI priority dispute; whether any DCM runs predate the 2003 paper (Europe PMC and OpenAlex show no earlier neuroimaging DCM publication; unpublished runs cannot be checked).

**Objections, and the answers.**

- "The 'first run' of DCM is ambiguous." Agreed. Section 1.2 separates simulations, the first real dataset (auditory, SPM99-preprocessed) and the construct-validity dataset (attention to motion).
- "This is a London-centred history." Partly true, because DCM and SPM were developed there. The document includes the Californian Balloon model, Montreal templates, Julich cytoarchitecture, TAPAS and rDCM, Zang and colleagues' ReHo and ALFF, DPARSF and the Brainnetome, and external critics. A history of effective connectivity written from the causal-discovery tradition (Ramsey, Glymour, Sanchez-Romero) would put DCM in a smaller place than this one does.
- "Abstract-level verification is shallow." True for content claims: an abstract confirms what a paper claims, not that the claim holds. The 2003 DCM paper was read in full; for the rest, treat descriptions as "the paper reports", not "it is true that".

# Non-DOI sources

- **[W1]** SPM software page, Wellcome Centre for Human Neuroimaging, <https://www.fil.ion.ucl.ac.uk/spm/software/>, retrieved 27 September 2026. Release dates for SPM99, SPM2, SPM5, SPM8, SPM12.
- **[W2]** The Nobel Prize in Physiology or Medicine 2003, summary page, <https://www.nobelprize.org/prizes/medicine/2003/summary/>, page source retrieved 27 September 2026.
- **[W3]** MNI NIST atlases page, <https://nist.mni.mcgill.ca/atlases/>, retrieved 27 September 2026.
- **[W5]** SPM12 Release Notes, <https://www.fil.ion.ucl.ac.uk/spm/software/spm12/SPM12_Release_Notes.pdf>, retrieved 28 September 2026 (section 5.7.3, spectral DCM).
- **[W6]** Official SPM release history on GitHub: <https://github.com/spm/spm8> (final update r6313) and <https://github.com/spm/spm12> (r6225, 1 October 2014; r6470, 3 June 2015), file trees inspected 28 September 2026.
- **[W4]** FSL documentation, standard templates and atlases, <https://fsl.fmrib.ox.ac.uk/fsl/docs/other/datasets.html>, retrieved 27 September 2026.
- **[L1]** SPM25 file `Contents.m`: "Version 25.01.02 (SPM25) 23-Jan-2025".
- **[L2]** SPM25 file `spm_dcm_fmri_csd.m` header: "Karl Friston", "Copyright (C) 2013-2022".
- **[L3]** Headers of the SPM25 files `spm_dcm_estimate.m` (2002-2022), `spm_fx_fmri.m` (2002-2022, Friston and Stephan), `spm_gx_fmri.m` (2008-2022), `spm_nlsi_GN.m` (2001-2022), `spm_dcm_peb.m` and `spm_dcm_bmr.m` (2015-2022).
- **[L4]** SPM manual, DCM chapters: <https://www.fil.ion.ucl.ac.uk/spm/docs/manual/dcm/dcm/> (attention to visual motion) and <https://www.fil.ion.ucl.ac.uk/spm/docs/manual/dcm_rs/dcm_rs/> (spectral DCM: frequency bins, the 1000 Functional Connectomes example and its coordinates).
- **[L5]** SPM25 file `tpm/labels_Neuromorphometrics.xml` header: labels from the MICCAI 2012 Grand Challenge on Multi-Atlas Labeling, OASIS scans, CC BY-NC.
- **[L6]** Friston, Harrison and Penny (2003), author PDF from <https://www.fil.ion.ucl.ac.uk/~karl/Dynamic%20causal%20modelling.pdf>, read in full text 27 September 2026 (received and accepted dates, methods of both empirical examples, software note). Smith et al. (2011) was also read in full on 28 September 2026 for its treatment of DCM.

# Glossary

| Term | Meaning | Pronunciation | Value or range |
|---|---|---|---|
| A, B, C matrices | In DCM: A is intrinsic (endogenous) coupling, B is modulation of coupling by an input, C is the direct effect of inputs on regions. spDCM mainly estimates A. | | Rates in hertz |
| AAL | Automated Anatomical Labeling atlas | "A-A-L" | 90 regions (v1 abstract), later versions more |
| AC-PC | Line through the anterior and posterior commissures; the axis of Talairach space | "A-C, P-C" | |
| ALFF | Amplitude of low-frequency fluctuation | "alf" | Band 0.01 to 0.08 Hz in Zang 2007 |
| Balloon model | Model of blood volume and deoxyhaemoglobin dynamics in a venous compartment, DCM's haemodynamic core | | |
| Bilinear | Linear in states and in inputs separately, with a product term (the B matrix) | "by-linear" | |
| BIDS | Brain Imaging Data Structure | "bids" | |
| BMA / BMR / BMS | Bayesian model averaging / reduction / selection | | |
| BOLD | Blood oxygenation level-dependent contrast | "bold" | Signal changes of a few percent (4.3% in Bandettini 1992; 5 to 20% at 4 T in Ogawa 1992) |
| CompCor | Component-based noise correction | "comp-cor" | |
| Cross-spectral density (CSD) | Frequency-domain covariance between two time series; its zero-lag integral relates to correlation | | spDCM default 1/128 to 0.1 Hz, 32 bins |
| Cytoarchitecture | Organisation of cell types and layers seen under the microscope | "sy-toe-architecture" | |
| DCM | Dynamic causal modelling | "D-C-M" | |
| DMN | Default mode network (here mPFC, PCC, LIPC, RIPC) | | |
| Effective connectivity | Directed influence one neural population exerts on another | | |
| Eigenvariate | The first principal component of the voxel time series in a VOI, what SPM uses as the regional signal | "eye-gen-variate" | |
| EPI | Echo-planar imaging | "E-P-I" | TR about 0.5 to 3 s in practice |
| F (free energy) | Variational lower bound on log model evidence, the score DCM maximises | | In nats; differences above about 3 are conventionally "strong" evidence [UNVERIFIED convention threshold] |
| Functional connectivity | Statistical dependence (for example correlation) between regional signals, undirected | | Pearson r from -1 to 1 |
| GLM | General linear model | | |
| HRF | Haemodynamic response function | | Peak about 5 to 6 s after a brief event [UNVERIFIED] |
| ICA | Independent component analysis | | |
| ICBM152 | Template averaged from 152 ICBM scans; linear and nonlinear (2009) versions | "I-C-B-M one-fifty-two" | |
| LIPC / RIPC | Left / right lateral parietal DMN nodes; read as inferior parietal (SPM manual) or intraparietal (Sharaev 2016) | | |
| MNI305 | Template averaged from 305 scans at the Montreal Neurological Institute | | |
| ICBM 2009c asymmetric | The ICBM 2009c nonlinear asymmetric template, named MNI152NLin2009cAsym in fMRIPrep and TemplateFlow | | |
| mPFC / PCC | Medial prefrontal cortex / posterior cingulate cortex | | |
| NMR | Nuclear magnetic resonance | | |
| Parcellation | Division of the brain into non-overlapping labelled regions | | |
| PEB | Parametric empirical Bayes: a group-level GLM over DCM parameters | "peb" | |
| Pp | Posterior probability that a parameter or effect is present | | 0 to 1; 0.95 is the common reporting threshold |
| PPI | Psychophysiological interaction | | |
| Probabilistic atlas | Each voxel carries the probability of belonging to each label across subjects | | 0 to 1 per label |
| rDCM | Regression DCM | | |
| ReHo | Regional homogeneity, Kendall's coefficient of concordance among neighbouring voxels | "ree-ho" | 0 to 1 |
| RETROICOR | Retrospective image-based correction of cardiac and respiratory noise | "retro-I-cor" | |
| sDCM | Stochastic DCM | | |
| SEM | Structural equation modelling | | |
| SMS / multiband | Simultaneous multi-slice excitation | | Acceleration factors 2 to 16 (Moeller 2010 reports 16-fold) |
| spDCM | Spectral DCM for resting-state fMRI | "spectral D-C-M" | |
| SPM | Statistical parametric mapping, and the MATLAB software of that name | | Versions 91 to 25 |
| T (tesla) | Unit of magnetic field strength | "tess-la" | Clinical fMRI 1.5 to 3 T; research up to 7 T and beyond |
| T2, T2* | Transverse relaxation time; T2* includes field inhomogeneity and carries the BOLD effect | "T-two star" | Tens of milliseconds in brain at 3 T [UNVERIFIED] |
| Talairach space | Coordinate system from the 1988 Talairach and Tournoux atlas | "tah-lie-rack" | |
| Template | Reference brain image defining a coordinate space | | |
| TE / TR | Echo time / repetition time | | DCM 2003: TE 40 ms, TR 1.7 s and 3.22 s |
| VOI | Volume of interest (the region from which a node's signal is extracted) | | Conventionally 8 mm radius spheres in spDCM examples |

# Verification note and references

Each DOI was looked up on Crossref on 27 September 2026, and the first author and year were compared by script. Of 233 records, 230 matched. The other 3 were checked by title and are the correct papers with faults in the Crossref record: Evans et al. 1993 (no year given; taken from the conference DOI), McIntosh and Gonzalez-Lima 1994 (name stored as "McLntosh"), and Zang et al. 2007 (given and family names swapped). For Büchel and Friston 1997, Crossref lists only the first author; the second was taken from Europe PMC. The check was repeated on 29 December 2026 with 229 matches: the fourth difference is the 2009 translation of von Economo and Koskinas, where Crossref lists only the editor. The records are in `build/verified.json` and `references-verified.csv`, and `build/check_dois.py` repeats the check.

{REFERENCES}
