# Fracture testing: Why a crack advances

Source: https://ml-biomat.com/tutorials/experimental-methods/m03/en/
Language: en

Starting from a small cut, explore the physical mechanisms of crack growth, learn how to observe cracks, calculate energy release rates, and assess growth stability. Through double cantilever beam tests, hydrogel pure-shear experiments, and practical Python exercises, develop the ability to select appropriate experimental methods and evaluate the reliability of fracture measurements.

## 1. Why does a crack make a material easier to break?

When opening a food package, you may notice something interesting: pulling directly on the plastic film can make it difficult to break, yet a small cut at its edge may allow you to tear it apart easily. The cut has not changed the composition of the film, but it can substantially reduce the force required to break it. Why can such a small defect have such a large effect on the failure of an entire material?

We can explore this phenomenon through a simple experiment. Cut two specimens of identical dimensions from the same film. Leave one specimen intact and introduce a small cut along the edge of the other. Slowly stretch both specimens in the same direction. Observe where significant deformation occurs, where failure begins, and how it develops. In many films, tearing is more likely to begin near the tip of an existing cut. Different materials, however, may deform and fail in different ways, which is precisely why experimental investigation is important.

![An illustrative comparison of deformation and crack growth in intact and notched films under equal grip displacement. The notch redistributes forces, concentrates deformation near the crack tip, and may promote crack growth. The forces carried by the two specimens need not be equal.](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/71aef87bf9c2927eb74b0ffa.svg?v=71aef87bf9c2)

Figure 1An illustrative comparison of deformation and crack growth in intact and notched films under equal grip displacement. The notch redistributes forces, concentrates deformation near the crack tip, and may promote crack growth. The forces carried by the two specimens need not be equal.

Why is the crack tip so important? In an intact material, forces can be transmitted through the continuous material. When a crack appears, some of these load-bearing paths are interrupted, and forces must redistribute around the crack. Consequently, the material near the crack tip may experience much greater local stress and deformation than regions farther away. In polymers, these localized deformations may lead to molecular chain stretching, network damage, cavitation, or other changes associated with the material's microstructure.

This also explains why a conventional tensile test cannot fully determine whether a material is durable. A material may have high tensile strength but be highly sensitive to scratches and cracks. Another material may be less stiff yet resist further crack growth through local deformation and energy dissipation. The stress a material can withstand and its resistance to crack growth are related but distinct properties.

Fracture experiments address precisely this distinction. Rather than simply observing when an entire specimen breaks, we focus on an existing crack. As the applied load increases, when does the crack begin to advance? Once it starts growing, does it continue to propagate, or does it stop after a short extension? Would the crack be more difficult to propagate in another material?

To answer these questions, we need an experiment in which loading can be controlled, crack positions can be observed, and crack growth can be analyzed quantitatively. We will begin with the double cantilever beam experiment, which provides a simple geometry and an observable crack, before developing the physical quantities used to describe crack growth and exploring how they apply to different materials.

## 2. How can we design an experiment to observe crack growth?

Imagine a book with some of its pages glued together, while the portions near the outer edge remain free to open. As we slowly pull the pages apart, we can clearly distinguish the separated region from the region that remains bonded. If we continue pulling, the bonded region may gradually separate, causing the boundary between the two regions to move. This closely resembles the process of observing crack growth in a fracture experiment.

The double cantilever beam (DCB) experiment uses a similar geometry to study fracture. The specimen consists of two slender beams bonded along an interface, with an initially separated region at one end forming a pre-existing crack. During the experiment, a loading system pulls the free ends of the two beams in opposite directions, opening the crack. As loading gradually increases, we can observe the crack tip from the side of the specimen and determine whether crack growth has begun.

Before causing the cracks to grow, let us make a simple comparison. Prepare two double cantilever beam specimens with identical materials, widths, thicknesses, and overall lengths. The only difference is their initial crack lengths. Apply the same small force to both specimens, ensuring that neither crack propagates. Which specimen do you expect to open further, and why?

![Loading and measurement in a double cantilever beam experiment, together with a comparison of elastic deformation in specimens with different initial crack lengths under the same small force. The specimen with the longer crack exhibits a larger opening displacement. Neither crack propagates during the comparison.](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/6e33f6ba5ac1dd3edab1b9ea.svg?v=6e33f6ba5ac1)

Figure 2Loading and measurement in a double cantilever beam experiment, together with a comparison of elastic deformation in specimens with different initial crack lengths under the same small force. The specimen with the longer crack exhibits a larger opening displacement. Neither crack propagates during the comparison.

As Figure 2 illustrates, the specimen with the longer initial crack has longer freely bending arms and therefore develops a larger opening displacement under the same force. A simple ruler provides a useful analogy. Hold one end of a ruler against a table, vary the length extending beyond the edge, and press down with approximately the same force. The longer the unsupported portion, the more easily the ruler bends. The two arms of a double cantilever beam behave in a similar way.

To turn this intuitive understanding into measurable quantities, we need to define several basic experimental variables. Let P denote the magnitude of the force applied to each arm, δ the increase in separation between the two loading points relative to their initial positions, and a the distance from the loading line to the crack tip. The specimen width is denoted by B, and the thickness of each arm by h. Note that P is the force magnitude on a single arm, whereas δ is the total relative opening displacement between the two arms.

Under small-deformation, linear elastic conditions, the ratio of opening displacement to applied force describes how easily the specimen opens. This quantity is called compliance, denoted by C. A higher compliance means that the specimen develops a larger opening displacement under the same force. Therefore, with all other conditions being equal, a double cantilever beam with a longer initial crack has a higher compliance.

In an actual experiment, we need to record not only the force measured by the testing machine, but also the specimen opening displacement and the crack-tip position, using a camera or another imaging system. The movement of the machine crosshead does not necessarily equal the specimen opening because the fixtures and machine frame may also deform. Synchronizing force, specimen opening, and crack position allows us to determine what is happening to the specimen at each loading state.

We have now established an important physical connection: a crack changes not only the local deformation near its tip but also the mechanical response of the entire specimen. When the crack actually advances, how is this change in mechanical response related to the energy required for crack growth? This is the question we will explore next.

## 3. Where does the energy for crack growth come from?

In the previous section, we found that a double cantilever beam becomes easier to open as its crack becomes longer. Crack length therefore influences not only the local deformation near the crack tip but also the mechanical response of the entire specimen. Now consider what happens to the energy within the specimen when the crack actually advances. Why do some cracks continue growing while others remain stationary even under an applied load?

First, consider a double cantilever beam whose crack has not yet grown. Slowly opening the two arms requires an applied force that causes them to bend. During this process, the loading system does work on the specimen, supplying mechanical energy. Some of this energy can be stored within the deformed material, much like a stretched spring that tends to return to its original shape. When the applied force decreases, this energy can be released through elastic recovery. We call it stored elastic energy.

How can we determine how much mechanical energy has been supplied? During an experiment, we can record the relationship between force and opening displacement. The area under the force–displacement curve represents the mechanical work supplied during loading. For an ideal elastic material, loading and unloading follow the same curve, and the supplied mechanical work is fully recoverable. Many polymeric materials, however, can recover their original shape after unloading while dissipating some energy through internal friction, molecular motion, and other processes. Shape recovery and energy recovery are therefore distinct concepts that must be assessed using the loading and unloading curves.

Next, imagine opening the double cantilever beam to a certain displacement and then fixing the positions of the loading points so that the opening remains unchanged. If the crack advances slightly under this condition, previously bonded material separates, increasing the freely bending length of both arms. As the specimen becomes more compliant, less force is required to maintain the original opening. For an ideal elastic beam, the stored elastic energy also decreases.

Where does this decrease in stored elastic energy go? Crack growth requires the formation of new crack surfaces and may involve molecular chain rupture, network damage, fiber bridging, and other dissipative processes near the crack tip. Mechanical energy released by the specimen can supply these processes. Crack growth is therefore not simply a change in geometry; it also involves the release and consumption of energy.

If we change the loading condition and maintain a constant force instead of a fixed opening, the situation becomes different. Crack growth makes the specimen more compliant, allowing the two arms to open further under the same force. Because the loading points continue moving, the loading system continues doing work on the specimen. The mechanical energy available for crack growth therefore depends not only on the energy already stored in the specimen but also on additional external work. To describe energy changes consistently under different loading conditions, we need to consider the potential energy of the system.

![Sources of energy during crack growth. A: External work stores elastic energy in an ideal elastic specimen. B: Assuming a small crack extension, fixed opening leads to a decrease in force and stored elastic energy, whereas constant force leads to increased opening and continued external work. C: The newly created projected area swept by the crack front provides the basis for defining the energy release rate. The comparison in B does not imply that spontaneous crack growth necessarily occurs.](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/00c7b28fa081dddab0cb4282.svg?v=00c7b28fa081)

Figure 2 supplementSources of energy during crack growth. A: External work stores elastic energy in an ideal elastic specimen. B: Assuming a small crack extension, fixed opening leads to a decrease in force and stored elastic energy, whereas constant force leads to increased opening and continued external work. C: The newly created projected area swept by the crack front provides the basis for defining the energy release rate. The comparison in B does not imply that spontaneous crack growth necessarily occurs.

One more question remains. If two specimens have different widths, their cracks create different amounts of new crack area even when advancing by the same distance. Directly comparing the total energy released is therefore inappropriate. Instead, we divide the decrease in system potential energy associated with crack growth by the newly created projected crack area. This gives the mechanical energy available per unit crack area. In the limit of an infinitesimal crack extension, this quantity is called the energy release rate, commonly denoted by G.

The energy release rate has units of J/m². Here, the word “rate” refers to the change in energy with crack area, rather than energy released per unit time. For a double cantilever beam with a straight crack front, the newly created projected crack area is the product of specimen width and crack extension. Although crack growth creates two new free surfaces, we use the area of a single projected crack plane. The definition of fracture resistance must follow the same area convention.

Having defined G as the driving force for crack growth, we also need a quantity describing the material's resistance to crack growth, denoted by R. In a simple quasistatic fracture model, a crack does not propagate spontaneously according to the model if the available mechanical energy is insufficient to overcome the fracture resistance. When the driving force reaches the resistance, the energetic condition for crack growth is satisfied. In an ideal model with constant fracture resistance, this resistance can be represented by the critical energy release rate G_{c}. In real materials, resistance may vary with crack extension, loading rate, and environmental conditions.

$$
G=-\frac{\partial\Pi}{\partial A_c}=-\frac{1}{B}\frac{\partial\Pi}{\partial a},\qquad G\geq G_c
$$

| Symbol | Meaning and units |
| --- | --- |
| ![Formula](https://ml-biomat.com/static/agent-math/86e66d54c5de5fb86d1da06d.svg) | Energy release rate, J/m². |
| ![Formula](https://ml-biomat.com/static/agent-math/51db0c676e18e6a142517806.svg) | System potential energy under the specified loading control, J, including stored energy and external work. |
| ![Formula](https://ml-biomat.com/static/agent-math/0e856b4c890d783d82136df7.svg) | Projected area of one crack plane, m². |
| ![Formula](https://ml-biomat.com/static/agent-math/7533ad047439b7d799dd7afe.svg) | Out-of-plane width of a straight crack front, m. |
| ![Formula](https://ml-biomat.com/static/agent-math/349015631ec44ef653936c85.svg) | Crack length for one advancing front, m. |
| ![Formula](https://ml-biomat.com/static/agent-math/cb6f84da03b8ec08dfd05485.svg) | Crack-growth resistance under the specified conditions, J/m². |

The energy release rate describes the decrease in system potential energy per unit increase in projected crack area under specified loading conditions. In a quasistatic model with constant fracture resistance, G≥G_{c} indicates that the energetic condition for crack growth is satisfied. When resistance evolves with crack extension, the current G should instead be compared with R. Crack area and fracture resistance must follow a consistent convention, without counting the two newly formed free surfaces twice.

We can now reconsider the film-tearing phenomenon observed in the first section from an energy perspective. Whether a crack grows depends both on how much energy the specimen and loading conditions can provide and on how much energy is required to overcome the material's resistance. Together, these factors govern crack behavior. However, a testing machine typically records only force and displacement directly, while a camera observes the crack position. How can we use these measurable quantities to calculate the energy release rate? In the next section, we will establish this connection using the concept of compliance introduced earlier.

## 4. How can we calculate the energy release rate from experimental data?

In the previous section, we introduced the energy release rate G, which describes the mechanical energy available per unit increase in crack area. In an actual experiment, however, the testing machine does not directly tell us the value of G. What we can measure are force, displacement, specimen dimensions, and crack length. Our task in this section is to establish a connection between these measurable quantities and the energy release rate.

Let us first revisit the definition of the energy release rate. Suppose a specimen is 20 mm wide and its crack advances by 1 mm, creating a projected crack area of 20 mm². If the system potential energy decreases by 0.006 J during this process, dividing the energy decrease by the newly created area gives 300 J/m². Because we are considering a finite crack extension, this result represents the average energy release rate over that interval. The local energy release rate at a particular crack length is obtained in the limit of an infinitesimal crack extension. Here, the change in potential energy is evaluated for crack growth under specified loading conditions, rather than between two arbitrary loading states.

The calculation itself is straightforward. The real difficulty lies in determining how the system potential energy changes as the crack advances. To address this problem, we can use the concept of compliance introduced in Section 2. Recall the two double cantilever beam specimens with different initial crack lengths. Under the same small force, the specimen with the longer crack develops a larger opening displacement. This readily observable phenomenon provides an important route to measuring the energy changes associated with crack growth.

First, we need to establish the relationship between crack length and compliance, a process known as compliance calibration. This can be done using a series of specimens with different known crack lengths or, where appropriate, by measuring the same specimen at different crack lengths. For each measurement, apply a small force that does not cause further crack growth and record the relationship between force and opening displacement. Within the approximately linear elastic regime, the ratio of opening displacement to force gives the specimen compliance.

Plotting the measured compliance against crack length gives a curve describing how the specimen becomes more compliant as the crack grows. What matters is not only the compliance at a particular crack length but also the slope of the curve at that position. A steeper slope means that the same small crack extension produces a greater increase in compliance. As we will see, this slope is precisely the quantity needed to calculate the energy release rate.

![From double cantilever beam measurements to the calculation of the energy release rate. Force and opening measurements at different fixed crack lengths establish the compliance calibration curve. Its slope at the current crack length, together with the corresponding force measurement, determines the energy release rate. All curves and data shown are constructed from a teaching model.](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/c71b38cefb95538fc6ff76c7.svg?v=c71b38cefb95)

Figure 3From double cantilever beam measurements to the calculation of the energy release rate. Force and opening measurements at different fixed crack lengths establish the compliance calibration curve. Its slope at the current crack length, together with the corresponding force measurement, determines the energy release rate. All curves and data shown are constructed from a teaching model.

Why does the slope of the compliance curve reflect an energy change? First consider a constant-force condition. For a linear elastic double cantilever beam, the stored elastic energy is half the product of force and opening displacement. Under constant force, the potential energy associated with the external force is the negative product of force and opening displacement. Adding the stored elastic energy and the external-force potential therefore gives a system potential energy equal to minus half the product of force and opening displacement.

Because the opening displacement equals the force multiplied by the compliance, the system potential energy can also be written as −P²C/2. Now imagine a small crack extension while the applied force remains constant. Crack growth increases the compliance and consequently decreases the system potential energy. The magnitude of this decrease depends on the current force and how rapidly compliance increases with crack length. Following the definition introduced in the previous section, taking the negative derivative of the system potential energy with respect to crack length and dividing it by the specimen width gives the following expression for the energy release rate.

$$
C(a)=\frac{\delta}{P},\qquad G=\frac{P^2}{2B}\frac{dC}{da}
$$

| Symbol | Meaning and units |
| --- | --- |
| ![Formula](https://ml-biomat.com/static/agent-math/c0c348883f19c18a48444415.svg) | Specimen opening compliance, mm/N. |
| ![Formula](https://ml-biomat.com/static/agent-math/349015631ec44ef653936c85.svg) | Crack length, mm. |
| ![Formula](https://ml-biomat.com/static/agent-math/e5b7c4267da3b3fe02d6ae1a.svg) | Relative opening between load points, mm. |
| ![Formula](https://ml-biomat.com/static/agent-math/1aaddf0d4be4d873ff6c0600.svg) | Magnitude of load on each side, N. |
| ![Formula](https://ml-biomat.com/static/agent-math/86e66d54c5de5fb86d1da06d.svg) | Energy release rate, N/mm; multiply by 1000 for J/m². |
| ![Formula](https://ml-biomat.com/static/agent-math/7533ad047439b7d799dd7afe.svg) | Crack-front width, mm. |

Under linear elastic conditions, compliance describes the opening response to an applied force, while its derivative with respect to crack length quantifies the change in compliance caused by crack extension. The energy release rate follows from this derivative, the current force, and the crack-front width. With N and mm as the basic units, G is obtained in N/mm; multiply by 1000 to convert to J/m².

If the opening displacement is held fixed instead, the loading system does no additional work during crack growth, and the change in system potential energy is simply the change in the specimen's stored elastic energy. Writing this energy as δ²/(2C), taking its negative derivative with respect to crack length at fixed opening, dividing by the specimen width, and using P=δ/C gives the same expression for the energy release rate. Thus, for the same linear elastic equilibrium state, G can be calculated from the current force and compliance derivative without memorizing separate equations for the two loading conditions. As the crack grows further, however, the force and opening follow different paths under the two conditions.

For a double cantilever beam with a regular geometry, beam bending theory can also establish the relationship between compliance and crack length directly. A longer freely bending portion of a slender beam deforms more readily. In the ideal beam model, compliance is proportional to the cube of the crack length and inversely proportional to the cube of the thickness of each arm. Changes in crack length and arm thickness can therefore have substantial effects on the mechanical response of the specimen. Substituting this compliance relationship into the preceding energy release rate expression gives the equations for an ideal double cantilever beam.

$$
C=\frac{8a^3}{EBh^3},\qquad G=\frac{12P^2a^2}{EB^2h^3}=\frac{3P\delta}{2Ba}
$$

| Symbol | Meaning and units |
| --- | --- |
| ![Formula](https://ml-biomat.com/static/agent-math/c0c348883f19c18a48444415.svg) | Ideal DCB compliance, mm/N. |
| ![Formula](https://ml-biomat.com/static/agent-math/349015631ec44ef653936c85.svg) | Distance from load line to crack tip, mm. |
| ![Formula](https://ml-biomat.com/static/agent-math/2f88d982a5fd3728e7074ecd.svg) | Young modulus of arm material, N/mm²=MPa. |
| ![Formula](https://ml-biomat.com/static/agent-math/7533ad047439b7d799dd7afe.svg) | Out-of-plane width, mm. |
| ![Formula](https://ml-biomat.com/static/agent-math/994427fe929fdf538d7c1be7.svg) | Thickness of each arm, mm. |
| ![Formula](https://ml-biomat.com/static/agent-math/86e66d54c5de5fb86d1da06d.svg) | Energy release rate, N/mm. |
| ![Formula](https://ml-biomat.com/static/agent-math/1aaddf0d4be4d873ff6c0600.svg) | Load magnitude on each arm, N. |
| ![Formula](https://ml-biomat.com/static/agent-math/e5b7c4267da3b3fe02d6ae1a.svg) | Relative opening of specimen load points, mm. |

These equations apply to symmetric, slender, linear elastic double cantilever beams with uniform cross-sections, assuming small-deflection bending and neglecting root rotation and shear deformation. P is the force magnitude on each arm, δ is the relative opening increment between the specimen loading points, and h is the thickness of each arm. Crosshead displacement that includes system deformation must not be substituted directly for specimen opening.

Let us now use a complete numerical example to see how these equations work. Suppose the double cantilever beam has a Young's modulus of 70 GPa, a specimen width of 20 mm, an arm thickness of 2 mm, and an initial crack length of 30 mm. The ideal beam compliance equation gives an initial compliance of approximately 0.019 mm/N. This means that, within the linear elastic regime before crack growth, each additional newton of force increases the specimen opening by approximately 0.019 mm.

If we additionally prescribe an interface fracture resistance of 300 J/m², the energy release rate equation can be used in reverse to calculate the force required for crack initiation. The units must be consistent: 70 GPa equals 70000 N/mm², while 300 J/m² equals 0.3 N/mm. Substituting these quantities into the equation gives a critical force of approximately 79 N. Using the relationship between compliance and force then gives a relative opening displacement of approximately 1.5 mm. Together, these values describe the initiation state predicted by the model.

In this example, the fracture resistance is prescribed in advance, allowing us to predict the initiation force. In actual research, however, we often face the inverse problem. We observe when the crack begins to grow, record the corresponding force and crack length, and use the calibrated compliance relationship to calculate G at that instant. This provides an estimate of the material's initiation resistance under the experimental conditions. Understanding the distinction between these two directions of analysis is more important than memorizing the numerical values in the example.

Real experiments do not always satisfy the assumptions of the ideal beam model. The displacement of the testing-machine crosshead may include deformation of the fixtures and machine frame rather than solely the specimen opening. Rotation may occur near the beam roots, and shorter or thicker beams may exhibit significant shear deformation. In practice, an appropriate compliance calibration or correction method should therefore be selected according to the specimen geometry and measurement conditions. If the material undergoes substantial nonlinear deformation, plasticity, or damage, the linear elastic equations presented here should not be used without further validation. The computational exercise later in this lesson will explore how to identify and address these issues.

Through compliance calibration and energy analysis, we can now use experimental records to determine whether a crack has reached the energetic condition for growth. However, this only addresses when crack growth can begin. Once the initiation condition has been reached, will the crack continue advancing if we stop increasing the force? What happens if the opening is held fixed instead? In the next section, we will investigate how loading conditions influence the stability of crack growth.

## 5. After initiation, why do some cracks continue growing while others stop?

Imagine performing a double cantilever beam fracture experiment, slowly increasing the opening between the two arms while recording the force and crack length. Initially, the crack remains stationary, and the force gradually increases with opening. Once the crack begins to grow, however, we may observe a seemingly unexpected phenomenon: although the testing machine continues opening the specimen, the measured force begins to decrease. Is the fracture process coming to an end, or is the crack still growing?

Recall the comparison in Section 2: a double cantilever beam becomes easier to open as its crack becomes longer. As the crack continues growing, the specimen therefore becomes increasingly compliant. Even while the opening increases, the force required to maintain that deformation may decrease. By examining the force curve alongside the synchronized crack-length record, we can see that decreasing force and continuing crack growth can occur simultaneously. The maximum force alone cannot tell us what happens throughout the fracture process.

Let us return to the instant when the crack first reaches its initiation condition, where the energy release rate equals the fracture resistance. What happens if the opening is held fixed? Would the result be different if the force were held constant? For now, assume that the fracture resistance remains constant. Make a prediction based on what you have learned, then explore the differences between the two loading conditions using the interactive exercise below. You are varying the assumed crack length rather than simulating crack motion in real time.

## Same initiation state: what happens next?

**Constant force**

[Figure: Constant force](https://ml-biomat.com/tutorials/experimental-methods/m03/en/#M03-force-beam)

**Fixed opening**

[Figure: Fixed opening](https://ml-biomat.com/tutorials/experimental-methods/m03/en/#M03-fixed-beam)

**Compare the driving force and fracture resistance**

[Figure: Energy release rate G/R](https://ml-biomat.com/tutorials/experimental-methods/m03/en/#M03-plot)

Change the crack length to test your prediction

View calculation details

E = 70 GPa · B = 20 mm · h = 2 mm · a₀ = 30 mm
Fracture resistance R = 300 J/m²

|  | Constant force | Fixed opening |
| --- | --- | --- |
| Current force P / N |  |  |
| Current opening δ / mm |  |  |
| Energy release rate G / (J/m²) |  |  |
| G/R |  |  |

Advanced exploration: parameter sweep

Vary the crack length, force, or opening to explore their effects on the driving force for crack growth. The specimen is no longer required to start from a common initiation state. Each adjustment represents a hypothetical equilibrium state, rather than a continuous fracture process in a single specimen.

[Figure: Energy release rate G/R](https://ml-biomat.com/tutorials/experimental-methods/m03/en/#M03-scan-plot)

**Model limitations** This model assumes ideal linear elastic beams with small deflections. The ratio of arm-tip deflection to free beam length is used as a preliminary screening criterion. A ratio below 5% does not guarantee that all model assumptions are satisfied.

**Test your understanding: Would the crack actually grow this way?**

Hold the force at 60 N and examine the states corresponding to crack lengths of 30 mm and 40 mm. Which states satisfy the energetic condition for crack growth? Can these two states be interpreted directly as a continuous crack growth record from the same specimen? Why?

Reveal the answer and explanation

The driving force for the shorter crack is below the resistance, whereas that for the longer crack exceeds it. Although changing the crack length can bring the model into a state that satisfies the growth condition, the initial state does not provide sufficient driving force for spontaneous growth. These two states therefore cannot be interpreted directly as a single experimental record of spontaneous crack growth.

The interactive exercise reveals two different trends. Why does the same initiation state lead to such different outcomes? We can explain this using the relationship between compliance and energy release rate established earlier.

First, consider holding the force constant. As the crack advances, the specimen becomes more compliant and develops a larger opening under the same force. The loading system therefore continues doing work on the specimen. According to the ideal double cantilever beam equations derived in the previous section, G is proportional to the square of the crack length under constant force. If the fracture resistance remains constant, a small crack extension increases the driving force and promotes further growth.

Now consider holding the opening fixed. Crack growth again makes the specimen more compliant, but because the separation between the loading points no longer increases, the force required to maintain that opening decreases. Combining the compliance and energy release rate equations shows that, in the ideal double cantilever beam model, G is inversely proportional to the fourth power of the crack length under fixed opening. If the fracture resistance remains constant, a small crack extension reduces the driving force below the resistance, creating a tendency for the crack to arrest.

It is important to distinguish holding the opening fixed from continuing to increase it. Holding the opening fixed means that no additional mechanical work is supplied through movement of the loading points. Continuing to increase the opening, by contrast, allows the testing machine to supply more energy. Therefore, even if a crack tends to arrest under fixed opening, gradually increasing the opening can bring the driving force back to the fracture resistance and sustain stable crack growth. This explains the experimental phenomenon introduced at the beginning of this section: the opening increases, the force decreases, and the crack continues advancing.

We can now distinguish two questions that are easily confused. Determining whether a crack currently satisfies the energetic condition for growth requires comparing the energy release rate G with the fracture resistance R. Assessing growth stability, however, requires starting from a critical state where the two are equal and examining how their relationship changes after a small crack extension. If the driving force increasingly exceeds the resistance as the crack advances, further growth is promoted. If a small extension reduces the driving force below the resistance, the crack tends to arrest.

The preceding discussion assumes constant fracture resistance, but real materials do not necessarily behave this way. In fiber-reinforced materials, for example, more fibers may remain connected across the crack surfaces as the crack advances. These bridging fibers resist further opening, increasing the driving force required for subsequent growth. Some polymers also develop larger dissipative regions as the crack grows. Such behavior can be described by a curve relating fracture resistance to crack extension, commonly called an R-curve.

When fracture resistance evolves, an increasing energy release rate does not necessarily imply unstable crack growth. What matters is whether the driving force or the resistance increases more rapidly. Under quasistatic conditions, starting from a state where G equals R, growth tends to be unstable if the local slope of G with respect to crack extension exceeds that of R, and stable if it is smaller. If the slopes are equal, this first-order comparison alone is insufficient to determine stability.

![Crack growth stability depends on loading conditions and fracture resistance. A: Under increasing opening, decreasing force can accompany continued crack growth. B: Starting from the same initiation state, constant force and fixed opening produce different trends in the driving force. C: The relative slopes of the driving force and resistance near a critical state govern local growth stability. Curves represent idealized model calculations or qualitative mechanism illustrations.](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/2edc04aabe9dec65e68f11ec.svg?v=2edc04aabe9d)

Figure 4Crack growth stability depends on loading conditions and fracture resistance. A: Under increasing opening, decreasing force can accompany continued crack growth. B: Starting from the same initiation state, constant force and fixed opening produce different trends in the driving force. C: The relative slopes of the driving force and resistance near a critical state govern local growth stability. Curves represent idealized model calculations or qualitative mechanism illustrations.

These comparisons show that crack growth stability is not a fixed property of the material alone. It arises from the combined effects of fracture resistance, specimen geometry, and loading conditions. Real testing machines also have finite stiffness and control response, and rapid crack growth may involve inertial effects. Ideal constant-force and fixed-opening models therefore help us understand the fundamental behavior but cannot directly predict every actual fracture process.

When reporting experimental results, distinguish between the initiation resistance, the resistance at a specified crack extension, and any steady resistance plateau reached after sufficient growth. If a material exhibits pronounced R-curve behavior, reporting a single fracture toughness value may omit important information. When comparing specimens of different sizes, also consider whether their boundaries constrain the crack-tip dissipation zone or fiber-bridging region.

## Further reading: Why can a longer crack reduce the stress a material can withstand?

In the preceding double cantilever beam experiment, we investigated crack growth through the energy release rate. For materials satisfying the assumptions of linear elastic fracture mechanics, the same problem can also be described through the stress field near the crack tip. The stress intensity factor characterizes the amplitude of this field. For an opening-mode crack, it is known as the mode I stress intensity factor and is written as K_{I}.

The stress intensity factor depends not only on the externally applied stress but also on crack length and specimen geometry. Under appropriate linear elastic conditions, it is directly related to the energy release rate. Stress-field analysis and energy analysis are therefore not two independent fracture theories, but two ways of describing the same crack growth problem.

$$
K_I=Y\sigma\sqrt{\pi a},\qquad G=\frac{K_I^2}{E^{\prime}},\qquad E^{\prime}=\begin{cases}E&\text{plane stress}\\ E/(1-\nu^2)&\text{plane strain}\end{cases}
$$

| Symbol | Meaning and units |
| --- | --- |
| ![Formula](https://ml-biomat.com/static/agent-math/cd6693efed951c5ba12757b7.svg) | Mode-I stress-intensity factor, Pa·√m. |
| ![Formula](https://ml-biomat.com/static/agent-math/ab4817775494786b06f0b9ce.svg) | Dimensionless factor appropriate to crack and specimen geometry. |
| ![Formula](https://ml-biomat.com/static/agent-math/ca41d625ee47e9b98c95d9a8.svg) | Remote tensile stress, Pa. |
| ![Formula](https://ml-biomat.com/static/agent-math/349015631ec44ef653936c85.svg) | Half-length of the centre crack in this example, m. |
| ![Formula](https://ml-biomat.com/static/agent-math/8662109ab709179527b5d176.svg) | Pi. |
| ![Formula](https://ml-biomat.com/static/agent-math/86e66d54c5de5fb86d1da06d.svg) | Energy release rate, J/m². |
| ![Formula](https://ml-biomat.com/static/agent-math/aafc579e21c51bd7eea76db7.svg) | Effective elastic modulus for the plane condition, Pa. |
| ![Formula](https://ml-biomat.com/static/agent-math/2f88d982a5fd3728e7074ecd.svg) | Young modulus, Pa. |
| ![Formula](https://ml-biomat.com/static/agent-math/5064898bae7c73820eaab47c.svg) | Poisson ratio, dimensionless. |

These equations apply to mode I fracture analysis of isotropic linear elastic materials, provided that the nonlinear crack-tip region is sufficiently small relative to the relevant geometrical dimensions. The geometry factor Y must match the specimen and loading configuration. For a central crack in an ideally wide plate, a denotes the crack half-length and Y equals 1. Plane stress and plane strain require different effective elastic moduli.

Consider a sufficiently wide thin plate containing a central crack perpendicular to the remote tensile loading direction. Suppose the material has a Young's modulus of 3 GPa and a critical energy release rate of 500 J/m², under plane stress conditions. When the crack half-length is 1 mm, the calculated critical remote stress is approximately 22 MPa. Increasing the crack half-length to 4 mm reduces the critical stress to approximately 11 MPa.

![Under ideal linear elastic conditions for a sufficiently wide thin plate with constant fracture resistance, a longer central crack requires a lower remote tensile stress to initiate growth.](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/7ed751a035d476f97e3cc1d9.svg?v=7ed751a035d4)

Figure 4 supplementUnder ideal linear elastic conditions for a sufficiently wide thin plate with constant fracture resistance, a longer central crack requires a lower remote tensile stress to initiate growth.

The most important result is not the two numerical stress values themselves, but their relationship: under these idealized conditions, increasing the crack length fourfold reduces the critical stress by half. Thus, even when fracture resistance remains unchanged, the size of an existing defect can substantially influence the load a structure can withstand. Here, a denotes the half-length of the central crack, not its total length. Other specimen geometries or plane strain conditions require the corresponding geometry corrections and elastic relationships.

The stress intensity factor approach relies on the assumptions of linear elastic fracture mechanics. In materials capable of large deformation, such as hydrogels, the nonlinear region near the crack tip may no longer be confined to a small local zone. We must then reconsider the experimental geometry and analysis method, while retaining the fundamental idea that crack growth requires energy. The next section introduces how this principle can be used to measure the fracture energy of soft hydrogels.

## 6. How do we measure the fracture energy of soft hydrogels?

Suppose we prepare two hydrogels that can both stretch to several times their original length and exhibit similar mechanical behavior in conventional tensile tests. Would they also show similar resistance to crack growth when a small cut is introduced? This question is particularly important for materials such as hydrogel dressings, flexible sensors, and artificial soft tissues. Materials rarely remain completely free of defects during use, and whether existing cracks continue to grow can directly influence their service life.

The double cantilever beam experiment introduced earlier uses elastic beam bending to relate force, crack length, and energy release rate. Soft hydrogels, however, can undergo large deformation, and the material near a crack tip may experience complex nonlinear deformation. We therefore cannot directly apply the small-deflection beam model. Nevertheless, the fundamental idea that crack growth requires energy remains unchanged. What we need is an experimental geometry better suited to large deformation, allowing the energy associated with crack growth to be determined through measurements.

One commonly used method is the pure-shear fracture test. Begin by preparing two groups of wide, short strip specimens from the same batch of hydrogel, with the specimen width substantially greater than the initial separation between the upper and lower grips. Both groups have matching initial dimensions. One group remains intact, while an initial edge crack is introduced into the other. During the experiment, the grips stretch the material along its height, while the crack propagates approximately along the width direction.

Why do we need two groups of specimens instead of simply stretching a cracked specimen and recording its breaking force? We actually need two different pieces of information. First, how far must the material be stretched before the crack begins to grow? Second, how much elastic energy is stored per unit volume at that deformation and available to drive crack growth? The cracked specimens primarily answer the first question, while the unnotched specimens help answer the second.

First, observe the cracked specimen. As the upper and lower grips gradually separate, the hydrogel stretches and the crack opens. Crack opening, however, does not necessarily mean that the crack has advanced. We need to observe the crack-tip position, identify when actual crack growth begins, and record the grip separation at that instant. Dividing the current grip separation by the initial grip separation gives the stretch λ. The stretch at crack initiation is denoted by λc and is called the critical stretch.

Next, stretch the unnotched specimens prepared from the same batch of material. Without a pre-existing crack, we can use the force and deformation records to investigate the tensile response of the material itself. Dividing the measured force by the specimen's original cross-sectional area gives the nominal stress S. Plotting nominal stress against stretch produces a curve describing the material's tensile behavior.

We can now connect the two measurements. Determine the critical stretch from the cracked specimen, then locate the same stretch on the stress–stretch curve of the unnotched specimen. The area under this curve, from the undeformed state to the critical stretch, represents the loading work per unit reference volume. For an ideal elastic material, this mechanical work is entirely stored as elastic energy and can therefore be used to calculate the energy available for crack growth.

![Two complementary measurements in a pure-shear fracture experiment. The cracked specimen determines the critical stretch at crack initiation, while the unnotched specimen provides the corresponding loading work per unit reference volume. For the ideal elastic model illustrated here, this work density equals the stored elastic energy density. Specimen deformation is shown schematically, and the curve is calculated from a teaching model.](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/4b44eb2cf71249c29d9ba9db.svg?v=4b44eb2cf712)

Figure 5Two complementary measurements in a pure-shear fracture experiment. The cracked specimen determines the critical stretch at crack initiation, while the unnotched specimen provides the corresponding loading work per unit reference volume. For the ideal elastic model illustrated here, this work density equals the stored elastic energy density. Specimen deformation is shown schematically, and the curve is calculated from a teaching model.

There is another important question to consider. The energy release rate introduced earlier represents energy per unit crack area, with units of J/m². The energy density obtained from the tensile curve represents energy per unit reference volume, with units of J/m³. How can we connect these two quantities? Why does the pure-shear experiment ultimately require only the stored energy density multiplied by the initial grip separation?

Imagine a wide strip that has already been stretched. The intact region far from the crack tip remains stretched between the grips, while the separated material behind the crack can contract and unload. When the crack advances slightly, part of the previously stretched material becomes part of the unloaded region behind the crack. For a sufficiently wide specimen satisfying ideal pure-shear conditions, the elastic energy released by a small crack extension can be represented by the energy previously stored in an equivalent strip of material.

![The mechanism of energy release during crack growth under ideal pure-shear conditions. Crack advancement unloads material behind the crack, and the associated energy change can be represented by an equivalent material strip in the reference configuration. Dividing its reference volume by the newly created projected crack area gives the initial grip separation H₀, establishing the relationship between stored energy density and energy release rate.](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/76f5d840fc65221aed2ea3bb.svg?v=76f5d840fc65)

Figure 5 supplementThe mechanism of energy release during crack growth under ideal pure-shear conditions. Crack advancement unloads material behind the crack, and the associated energy change can be represented by an equivalent material strip in the reference configuration. Dividing its reference volume by the newly created projected crack area gives the initial grip separation H₀, establishing the relationship between stored energy density and energy release rate.

To calculate this energy, return to the undeformed geometry of the specimen. Let H₀ denote the initial grip separation, t₀ the original thickness, and Δa the crack extension measured in the reference configuration. The reference volume of the equivalent unloaded material strip is H₀t₀Δa, while the newly created projected crack area is t₀Δa. Dividing the released elastic energy by the newly created crack area cancels the thickness and crack increment, leaving the product of the initial grip separation and stored energy density.

This is the physical reason why the initial height appears in the pure-shear fracture experiment. It is not an arbitrary length introduced to make the units consistent. Instead, it follows from the geometry of the material region that releases energy during crack growth. For an ideal elastic material, the following relationship gives the energy release rate at crack initiation, which can be identified with the initiation resistance under the corresponding experimental conditions.

$$
W(\lambda_c)=\int_1^{\lambda_c}S(\lambda)\,d\lambda,\qquad G_c=H_0W(\lambda_c)
$$

| Symbol | Meaning and units |
| --- | --- |
| ![Formula](https://ml-biomat.com/static/agent-math/b6053f2ba2b57f6638d0be7f.svg) | Stored energy per original volume of the unnotched elastic strip, J/m³=Pa. |
| ![Formula](https://ml-biomat.com/static/agent-math/98a445be63a324ba80515c96.svg) | Current/original grip separation, dimensionless. |
| ![Formula](https://ml-biomat.com/static/agent-math/c67cedfd9e1a287c0f930fba.svg) | Stretch at initiation in the corresponding notched strip, dimensionless. |
| ![Formula](https://ml-biomat.com/static/agent-math/4d93e1f4798eafa4154488df.svg) | Nominal tensile stress based on original area, Pa. |
| ![Formula](https://ml-biomat.com/static/agent-math/cb6f84da03b8ec08dfd05485.svg) | Initiation energy in the pure-shear geometry, J/m². |
| ![Formula](https://ml-biomat.com/static/agent-math/f510273c694c65128635cc0b.svg) | Initial grip separation, m. |

These equations apply to ideal elastic strips satisfying the geometrical requirements of pure shear. Nominal stress is defined using the original cross-sectional area, and stretch is the ratio of current to initial grip separation. The integrated stored energy density is expressed per unit reference volume. Both H₀ and the projected crack area are defined in the reference configuration. For materials exhibiting substantial dissipation, loading work cannot automatically be equated with recoverable elastic energy.

Note that pure shear is the traditional name for this experimental geometry. It does not mean that the upper and lower parts of the material slide horizontally relative to one another. The specimen is stretched along its height. Within a sufficiently wide strip, the intact region far from the lateral edges and crack tip undergoes approximately constrained deformation along the width direction. For a nearly incompressible hydrogel, its thickness decreases during stretching. This particular deformation state and specimen geometry provide the basis for the preceding energy relationship.

Consequently, this equation cannot be applied directly to every notched tensile specimen. The initial crack must be sufficiently long for the energy release rate to become approximately independent of crack length. At the same time, the remaining intact region must be sufficiently wide to avoid substantial influence from the opposite boundary. In practice, varying the initial crack length and specimen dimensions can help establish whether the measured fracture energy becomes consistent over an appropriate geometrical range, rather than judging the validity of pure-shear conditions from specimen appearance alone.

Let us now examine the calculation using an ideal elastic model. Suppose the hydrogel is described by an incompressible Neo-Hookean model with a shear modulus μ of 10 kPa. Under ideal pure-shear deformation, the nominal stress is S(λ)=μ(λ−λ⁻³), and the corresponding stored elastic energy density is W(λ)=μ(λ²+λ⁻²−2)/2. This constitutive model describes the current deformation conditions rather than relying on the small-deformation linear elastic relationship used for the double cantilever beam.

Suppose the specimen has an initial grip separation of 10 mm, and crack initiation in the cracked specimen is prescribed to occur at a stretch of 2. Integrating the nominal stress curve of the unnotched specimen from a stretch of 1 to 2 gives a stored energy density of 11.25 kPa, equivalent to 11250 J/m³. Multiplying this by the initial grip separation of 0.01 m gives an initiation energy of 112.5 J/m². Both the material parameters and critical stretch are prescribed values for the teaching model, not experimental measurements of a particular hydrogel.

Real toughened hydrogels are often considerably more complex than this ideal model. For example, in the highly stretchable and tough hydrogels reported by Sun and colleagues in 2012, the covalently crosslinked network can bridge the crack, while reversible connections in the ionically crosslinked network dissipate energy through dissociation. These mechanisms mean that crack growth involves not only the formation of new fracture surfaces but also energy dissipation throughout a larger region surrounding the crack tip. Investigating such mechanisms generally requires more than a single tensile or fracture measurement.

We can perform loading–unloading experiments to examine whether the curves exhibit substantial hysteresis. We can also vary the waiting time after unloading and stretch the material again to determine whether its mechanical response recovers. These experiments help reveal how much mechanical energy is dissipated during deformation and whether the underlying dissipative mechanisms can recover. Importantly, for materials exhibiting significant viscoelasticity or damage, the area under the loading curve of an unnotched specimen represents the mechanical work supplied. It cannot automatically be interpreted entirely as recoverable elastic energy. The definition of measured fracture energy, loading history, and energy analysis method must therefore be clearly specified.

Looking back at this section, we have completed the transition from experimental observations to a fracture parameter. The cracked specimen identifies the initiation condition, the unnotched specimen provides information about the energy associated with material deformation, and the appropriate experimental geometry connects energy per unit volume with energy per unit crack area. Although hydrogel strips and double cantilever beams require different specimens and calculation methods, both follow the same fundamental principle: crack growth depends on the relationship between the energy available from the system and the energy required to overcome fracture resistance.

## 7. How can we obtain reliable fracture energy measurements from raw experimental records?

The preceding sections introduced the fundamental principles of fracture experiments and explained how double cantilever beams and pure-shear strips can be used to measure fracture energy. Now suppose we have completed an experiment and obtained force and displacement records from the testing machine, together with images of crack growth. How should we process these data? If the resulting fracture energy curve appears smooth and consistent, how can we determine whether it is actually reliable?

The first step is to establish a data record that represents the experimental process. For a double cantilever beam test, we need at least the force, specimen opening, and crack length at each measurement instant, together with specimen width, arm thickness, and relevant experimental conditions. The testing machine and camera may operate at different sampling frequencies, so the hundredth row of one file does not necessarily correspond to the hundredth row of another. Mechanical signals and crack images should be aligned using a common time reference, with appropriate temporal interpolation where necessary.

Crack-length measurements also require a consistent criterion. In fracture images of polymeric materials, shadows produced by crack opening, stress-whitened regions, changes in surface texture, and the actual location of material separation may not coincide. Begin by selecting several clear images and establishing a crack-tip identification criterion, then apply it consistently throughout the experiment. If the crack tip cannot be reliably identified in part of the image sequence, retain the corresponding uncertainty or missing records rather than forcing a precise position estimate.

When estimating crack velocity, frame-to-frame position errors may be substantially amplified by differentiation, making it important to report the time window or smoothing method used. For the energy release rate calculations in this lesson, however, it is more important to ensure that force and crack length correspond to the same experimental state. Improving the alignment between measured quantities is generally more valuable than reporting additional decimal places.

### Why does the displacement measurement location matter?

Recall the double cantilever beam equations from Section 4, where opening displacement refers to the relative displacement between the two specimen loading points. In practice, however, the most readily available displacement record often comes from the testing-machine crosshead. When the crosshead moves, the specimen deforms, but the fixtures, connecting components, and machine itself may also undergo elastic deformation. Consequently, crosshead displacement does not necessarily equal the actual specimen opening.

If the additional deformation of the experimental system is approximately proportional to force, it can be represented by a system compliance. Crosshead displacement is then the sum of specimen opening and additional system deformation. As the force increases, deformation of the system also increases. Substituting uncorrected crosshead displacement into the ideal double cantilever beam energy equation may therefore incorrectly attribute system deformation to the specimen, introducing a systematic calculation bias.

One approach is to use compliance calibration data at different crack lengths to separate specimen compliance from system compliance. For an ideal double cantilever beam, specimen compliance is proportional to the cube of crack length. If system compliance remains constant throughout the experiment, total compliance can be expressed as C_{total} = ka³ + C₀, where the first term represents specimen compliance and the second represents additional system compliance. Fitting the calibration data allows these contributions to be estimated.

![Influence of displacement measurement location on energy release rate calculations for double cantilever beams. A: Crosshead displacement may include system deformation in addition to specimen opening. B: Compliance calibration provides an estimate of system compliance. C: Calculations using matched force and crack-length records differ only in their displacement input. Curves are based on synthetic teaching data, and the primary comparison includes only propagation-stage records satisfying the calibration range and small-deflection screening criteria.](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/98696e42faf19deeb9bcaabe.svg?v=98696e42faf1)

Figure 6Influence of displacement measurement location on energy release rate calculations for double cantilever beams. A: Crosshead displacement may include system deformation in addition to specimen opening. B: Compliance calibration provides an estimate of system compliance. C: Calculations using matched force and crack-length records differ only in their displacement input. Curves are based on synthetic teaching data, and the primary comparison includes only propagation-stage records satisfying the calibration range and small-deflection screening criteria.

Using the estimated system compliance, we can subtract the corresponding system deformation from the crosshead displacement to obtain a corrected specimen opening. Alternatively, the energy release rate can be calculated directly using the compliance derivative. Because the derivative of constant system compliance with respect to crack length is zero, it makes no direct contribution to the energy release rate under this idealized condition. However, if system compliance changes with force, fixture configuration, or crack length, a single constant cannot provide an adequate correction.

### Testing different analysis methods using the same data

To examine the influence of displacement measurement location, the program constructs a set of ideal double cantilever beam experiment records. The model assumes constant fracture resistance and generates stable crack growth under increasing opening. Small, reproducible measurement perturbations are then introduced into the force, opening, and crack-length records to reproduce some characteristics of experimental data. All data are generated from a teaching model rather than measured from an actual material.

We can perform three calculations using the same force and crack-length records. The first uses the locally measured specimen opening, the second uses crosshead displacement containing additional system deformation, and the third uses crosshead displacement corrected for system compliance. All three calculations use the same ideal beam equation, changing only the displacement input. This allows the observed differences to be attributed to displacement measurement and correction rather than differences in data or computational models.

The program also retains the compliance derivative method as a separate calculation route. Rather than directly using the opening displacement at every frame, it calculates G from the current force, crack length, and independently calibrated compliance derivative. Comparing this route with the three displacement-based calculations helps identify substantial inconsistencies between compliance calibration and displacement measurements.

Not every record is suitable for inclusion in the main statistical analysis. For example, applying a calibrated compliance relationship to a crack length outside the calibration range involves extrapolation. As specimen deformation increases, the small-deflection assumption of the ideal beam model may also become less appropriate. The program therefore retains the complete original records but uses propagation-stage data satisfying both the calibration range and the earlier small-deflection screening criterion for its primary comparison. Records that fail these checks remain available for inspection without being included in the main statistics.

In the constructed teaching model, after applying these screening criteria, the average energy release rate is approximately 300 J/m² using local opening, 316 J/m² using uncorrected crosshead displacement, and 298 J/m² using corrected crosshead displacement. The compliance derivative method gives approximately 297 J/m². The important observations are the systematic overestimation caused by uncorrected crosshead displacement and the agreement between calculation routes after correction, rather than which method most closely matches the prescribed resistance to several decimal places.

In the synthetic model, the actual initiation instant is known in advance, allowing the program to identify the propagation stage directly from the model state. This approach is unavailable when analyzing your own experimental data. Crack initiation should instead be identified using synchronized crack images and mechanical records, with an explicitly documented rule for identifying the propagation stage. The teaching model helps us check the analysis method; it does not replace physical judgment in real experiments.

### Running the program and analyzing your own data

When running the program for the first time, avoid changing the material parameters or equations immediately. Open the generated compliance calibration table and experiment records, inspect the crack length, force, local opening, and crosshead displacement columns, and relate them to the plotted curves. Then examine which records are included in the primary comparison, which are excluded because of calibration or model screening limits, and the energy release rate calculated by each method.

#### Python exercise: From experimental records to energy release rate

Run the complete example to examine compliance calibration, crack growth records, and calculations using different displacement measurements. Inspect the generated data tables before modifying parameters or analyzing your own experimental records.

[Download the complete Python program](https://ml-biomat.com/static/tutorials/experimental-methods/downloads/M03-revised.zip)

**main.py**

```
"""M03 | Synthetic DCB records and an independent pure-shear integration check."""
import argparse
from pathlib import Path

import numpy as np

from analysis import analyze, plot, report, write_rows


def generate(output, width):
    # N and mm. Each arm has thickness h. The reference resistance is in N/mm.
    E, h, a0, resistance = 70000., 2., 30., 0.3
    system = 0.003  # mm/N
    rng = np.random.default_rng(1903)

    def compliance(a):
        return 8 * a**3 / (E * width * h**3)

    lengths = np.linspace(25, 65, 9)
    total = compliance(lengths) + system
    observed = total * (1 + rng.normal(0, 0.007, len(lengths)))
    # The earlier example stored compliance only. Reconstruct a zeroed low-load pair.
    calibration = [dict(crack_length_mm=a, force_N=5, crosshead_mm=5*c)
                   for a, c in zip(lengths, observed)]
    write_rows(output / "calibration.csv", calibration)
    write_rows(output / "calibration_truth.csv", [
        dict(crack_length_mm=a, true_C_mm_N=c) for a, c in zip(lengths, total)])

    P0 = np.sqrt(resistance * E * width**2 * h**3 / (12 * a0**2))
    onset = P0 * compliance(a0)
    opening = np.linspace(0.05, 8, 400)
    a = np.maximum(a0, (3 * E * h**3 * opening**2 / (16 * resistance))**0.25)
    force = opening / compliance(a)

    # Preserve the original noise sequence. Time and crosshead travel are synthetic.
    load = force + rng.normal(0, 0.15, len(force))
    local = opening + rng.normal(0, 0.003, len(opening))
    crack = a + rng.normal(0, 0.12, len(a))
    stage = local + system * load
    frames, truth = [], []
    for i, d in enumerate(opening):
        frames.append(dict(time_s=i/100, crack_length_mm=crack[i], force_N=load[i],
                           local_opening_mm=local[i], crosshead_mm=stage[i],
                           is_propagation=int(d >= onset)))
        truth.append(dict(record=i+1, local_mm=d, crosshead_mm=d+system*force[i],
                          force_N=force[i], crack_length_mm=a[i],
                          G_J_m2=1000 * 3 * force[i] * d / (2 * width * a[i])))
    write_rows(output / "experiment.csv", frames)
    write_rows(output / "truth.csv", truth)
    return dict(seed=1903, E_MPa=E, h_mm=h, a0_mm=a0, onset_opening_mm=float(onset),
                resistance_J_m2=1000*resistance, C_system_mm_N=system,
                reconstructed_load_N=5, synthetic_time_step_s=0.01)


def gel_check(output):
    # Independent example. 1 kPa × 1 mm = 1 J/m².
    mu, height = 10., 10.
    stretch = np.linspace(1, 2.5, 601)
    stress = mu * (stretch - stretch**-3)
    energy = 0.5 * mu * (stretch**2 + stretch**-2 - 2)
    percent = (stretch - 1) * 100
    use = stretch <= 2
    work = np.trapezoid(stress[use], stretch[use])
    check = np.trapezoid(stress[use], percent[use] / 100)
    write_rows(output / "gel.csv", [
        dict(stretch=s, strain_percent=p, nominal_stress_kPa=t, stored_energy_kPa=w)
        for s, p, t, w in zip(stretch, percent, stress, energy)])
    return dict(stretch_at_onset=2, height_mm=height, mu_kPa=mu,
                numeric_J_m2=float(height*work), from_percent_J_m2=float(height*check),
                analytical_J_m2=float(height*energy[use][-1]))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--language", choices=("zh", "en"), default="en")
    args = parser.parse_args()
    folder = args.output
    if folder.exists() and any(folder.iterdir()):
        parser.error("Choose a new or empty output folder")
    folder.mkdir(parents=True, exist_ok=True)
    width = 20.
    model = generate(folder, width)
    points, records, summary = analyze(folder/"calibration.csv", folder/"experiment.csv",
                                       width, folder)
    summary.update(synthetic_model=model, gel=gel_check(folder))
    plot(folder, args.language, points, records, summary)
    report(folder, summary)
```

analysis.py

**analysis.py**

```
"""Mode I DCB | N, mm and J/m². Shared by the demonstration and CSV entry points."""
import csv
import json
import math
import shutil
from collections import defaultdict
from pathlib import Path

import numpy as np

LOCAL = "local_opening_mm"
CROSS = "crosshead_mm"
A = "crack_length_mm"
P = "force_N"
ROUTES = ("local", "raw", "corrected", "derivative")


def read_rows(path, required):
    with Path(path).open(encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        fields = reader.fieldnames or []
        if len(set(fields)) != len(fields) or not required.issubset(fields):
            raise ValueError(f"{path}: check header, required: {sorted(required)}")
        rows = list(reader)
        if not rows or any(None in r for r in rows):
            raise ValueError(f"{path}: empty table or extra cells")
        return rows


def write_rows(path, rows, fields=None):
    with Path(path).open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fields or list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)


def number(row, field):
    try:
        x = float(row.get(field))
    except (TypeError, ValueError):
        return None
    return x if math.isfinite(x) else None


def fit_calibration(rows):
    """Estimate one compliance per crack length, then fit total C = k a³ + C0."""
    groups = defaultdict(list)
    audit = []
    for i, row in enumerate(rows, 1):
        a, p, d = (number(row, field) for field in (A, P, CROSS))
        reason = ""
        if a is None or a <= 0:
            reason = "invalid_crack_length"
        elif p is None or p <= 0:
            reason = "nonpositive_or_missing_force"
        elif d is None or d <= 0:
            reason = "nonpositive_or_missing_displacement"
        else:
            groups[a].append((p, d, i))
        audit.append(dict(record=i, excluded=reason))

    points = []
    for a, values in sorted(groups.items()):
        forces, travel, ids = zip(*values)
        if len(values) == 1:
            c = travel[0] / forces[0]  # zeroed measurements, linear response
        elif len(set(forces)) > 1:
            f = np.array(forces) - np.mean(forces)
            c = float(f @ (travel - np.mean(travel)) / (f @ f))
        else:
            c = None
        if c is None or not math.isfinite(c) or c <= 0:
            for i in ids:
                audit[i-1]["excluded"] = "unidentifiable_or_nonpositive_compliance"
            continue
        points.append(dict(crack_length_mm=a, n=len(values), C_mm_N=c,
                           fitted_mm_N=None, residual_mm_N=None))

    fit = dict(lengths=len(points), k_per_N_mm2=None, C0_mm_N=None, min_mm=None,
               max_mm=None, status="insufficient_lengths", correction=False)
    if len(points) < 3:
        return fit, points, audit
    a = np.array([x[A] for x in points])
    y = np.array([x["C_mm_N"] for x in points])
    # Normalize a³ by its largest value for a better scaled regression.
    X = np.column_stack(((a / a[-1])**3, np.ones_like(a)))
    (slope, intercept), _, rank, _ = np.linalg.lstsq(X, y, rcond=None)
    if rank < 2:
        fit["status"] = "unidentifiable"
        return fit, points, audit
    k, c0 = float(slope / a[-1]**3), float(intercept)
    fit.update(k_per_N_mm2=k, C0_mm_N=c0, min_mm=float(a[0]), max_mm=float(a[-1]))
    for point in points:
        predicted = k * point[A]**3 + c0
        point.update(fitted_mm_N=predicted, residual_mm_N=point["C_mm_N"]-predicted)
    if k <= 0 or np.ptp(y) == 0:
        fit["status"] = "nonpositive_slope"
    elif c0 < 0:
        fit["status"] = "negative_intercept"
    else:
        fit.update(status="inspect_residuals", correction=True)
    return fit, points, audit


def analyze_rows(rows, width, fit):
    """Preserve input order. Blank outputs are unavailable, never imputed."""
    if not math.isfinite(width) or width <= 0:
        raise ValueError("width-mm must be finite and positive")
    if not ({CROSS, LOCAL} & rows[0].keys()):
        raise ValueError(f"Include {LOCAL} or {CROSS}")
    results = []
    last_time = -math.inf
    for i, row in enumerate(rows, 1):
        time, a, p, local, raw = (number(row, name) for name in ("time_s", A, P, LOCAL, CROSS))
        phase = (row.get("is_propagation") or "").strip()
        if time is None or time <= last_time:
            raise ValueError(f"Record {i}: time_s must be finite and strictly increasing")
        last_time = time
        if phase not in ("", "0", "1"):
            raise ValueError(f"Record {i}: is_propagation must be 0, 1 or blank")

        reasons = []
        if a is None or a <= 0:
            reasons.append("invalid_crack_length")
            a = None
        if p is None or p <= 0:
            reasons.append("zero_force" if p == 0 else "invalid_force")
        if local is not None and local < 0:
            local = None
        if raw is not None and raw < 0:
            raw = None
        if raw is None and local is None:
            reasons.append("no_displacement")
        in_range = None
        if a and fit["min_mm"] is not None:
            in_range = int(fit["min_mm"] <= a <= fit["max_mm"])
        if not in_range:
            reasons.append("outside_range" if in_range == 0 else "range_unverified")

        # Use the very same measured force and crack length for every route.
        G = dict.fromkeys(ROUTES)
        corrected = None
        if a and p is not None and p >= 0:
            factor = 1000 * 3 * p / (2 * width * a)
            if local is not None:
                G["local"] = factor * local
            if raw is not None:
                G["raw"] = factor * raw
                if in_range and fit["correction"]:
                    estimate = raw - p * fit["C0_mm_N"]
                    if estimate >= 0:
                        corrected = estimate
                        G["corrected"] = factor * corrected
                    else:
                        reasons.append("negative_corrected_opening")
            if in_range and fit["status"] in ("negative_intercept", "inspect_residuals"):
                dC_da = 3 * fit["k_per_N_mm2"] * a**2
                G["derivative"] = 1000 * p**2 * dC_da / (2 * width)

        opening = local if local is not None else corrected
        source = "local" if local is not None else "corrected" if corrected is not None else "unverified"
        ratio = opening / (2 * a) if a and opening is not None else None
        small = None if ratio is None else int(ratio <= 0.05)
        if not small:
            reasons.append("deflection_unverified" if small is None else "above_5_percent")
        if phase != "1":
            reasons.append("not_propagation" if phase == "0" else "phase_unknown")
        if not fit["correction"]:
            reasons.append(fit["status"])
        result = dict(record=i, time_s=time, crack_length_mm=a, force_N=p,
                      is_propagation=phase, in_range=in_range, opening_source=source,
                      deflection_ratio=ratio, small_deflection=small, corrected_mm=corrected)
        for key in ROUTES:
            result["G_" + key + "_J_m2"] = G[key]
        result["excluded"] = "|".join(reasons)
        results.append(result)

    # All channels with valid data share a single subset. No per-route cherry-picking.
    candidates = [r for r in results if not r["excluded"]]
    names = [f"G_{key}_J_m2" for key in ROUTES]
    active = [k for k in names if any(r[k] is not None for r in candidates)]
    for r in results:
        missing = [k for k in active if r[k] is None]
        if missing and not r["excluded"]:
            r["excluded"] = "unmatched:" + "|".join(missing)
        r["included"] = int(not r["excluded"])
    common = [r for r in results if r["included"]]
    summary = dict(width_mm=width, calibration=fit, records=len(rows),
                   propagation=sum(r["is_propagation"] == "1" for r in results),
                   matched_records=len(common))
    if common:
        summary["common_means"] = {k: math.fsum(r[k] for r in common)/len(common) for k in active}
    return results, summary


def analyze(calibration, experiment, width, output):
    calibration_rows = read_rows(calibration, {A, P, CROSS})
    frames = read_rows(experiment, {"time_s", A, P})
    fit, points, audit = fit_calibration(calibration_rows)
    records, summary = analyze_rows(frames, width, fit)
    output.mkdir(parents=True, exist_ok=True)
    # Keep the unmodified CSVs, including blank cells and extra columns.
    for src, name in ((calibration, "calibration.csv"), (experiment, "experiment.csv")):
        if src.resolve() != (output / name).resolve():
            shutil.copyfile(src, output / name)
    write_rows(output / "calibration_audit.csv", audit)
    write_rows(output / "fit.csv", points,
               [A, "n", "C_mm_N", "fitted_mm_N", "residual_mm_N"])
    write_rows(output / "frames.csv", records)
    return points, records, summary


def report(output, summary):
    text = json.dumps(summary, indent=2, allow_nan=False)
    (output / "summary.json").write_text(text + "\n", encoding="utf-8")
    print(text)


def plot(output, language, points, rows, summary):
    """Show the fit and its residuals. G lines break at every excluded record."""
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    from matplotlib import font_manager

    def label(zh, en):
        return zh if language == "zh" else en

    if language == "zh":
        fonts = {f.name for f in font_manager.fontManager.ttflist}
        for name in ("Microsoft YaHei", "Noto Sans CJK SC", "PingFang SC", "SimHei"):
            if name in fonts:
                plt.rcParams["font.family"] = [name, "DejaVu Sans"]
                break
        else:
            raise RuntimeError("Use --language en or install Noto Sans CJK SC")
    plt.rcParams.update({"font.size": 11, "axes.spines.top": False,
                         "axes.spines.right": False, "axes.edgecolor": "#51687b",
                         "text.color": "#18344a", "axes.labelcolor": "#18344a"})
    fig = plt.figure(figsize=(11, 8.8), layout="constrained")
    grid = fig.add_gridspec(2, 2, height_ratios=[1, 1.35], hspace=0.12)
    fit_ax, err_ax, g_ax = (fig.add_subplot(g) for g in (grid[0,0], grid[0,1], grid[1,:]))
    fit = summary["calibration"]
    x = np.array([p[A]**3 for p in points])
    fit_ax.scatter(x, [p["C_mm_N"] for p in points], color="#147f72", zorder=3,
                   label=label("标定数据", "Calibration data"))
    if fit["k_per_N_mm2"] is not None:
        span = np.array([0, max(x)])
        fit_ax.plot(span, fit["k_per_N_mm2"] * span + fit["C0_mm_N"], color="#305c97",
                    label=label("拟合关系", "Fitted relationship"))
        err_ax.axhline(0, color="#587282", linestyle="--")
        err_ax.scatter(x, [p["residual_mm_N"] for p in points], color="#305c97")
    cube = label("裂纹长度的三次方 a³", "Cubed crack length a³") + " (mm³)"
    fit_ax.set(xlabel=cube, ylabel=label("总柔度", "Total compliance") + " (mm/N)")
    fit_ax.legend(frameon=False)
    err_ax.set(xlabel=cube, ylabel=label("残差", "Residual") + " (mm/N)")
    if not fit["correction"]:
        err_ax.set_title(fit["status"], color="#a43924")
    if "synthetic_model" in summary:
        fig.suptitle(label("合成数据", "Synthetic data"))
        g_ax.axhline(summary["synthetic_model"]["resistance_J_m2"], color="#344d62",
                     linestyle="--", label=label("规定阻力", "Prescribed resistance"))
    for method, color, title in (
        ("raw", "#ba4c2a", label("未修正横梁位移", "Uncorrected crosshead displacement")),
        ("local", "#087b70", label("局部开口", "Local opening")),
        ("corrected", "#3154a2", label("修正后横梁位移", "Corrected crosshead displacement"))):
        key = "G_" + method + "_J_m2"
        if key in summary.get("common_means", {}):
            g_ax.plot([r[A] for r in rows],
                      [r[key] if r["included"] else np.nan for r in rows],
                      color=color, linewidth=1.4, marker=".", markersize=2.8, label=title)
    g_ax.set(xlabel=label("裂纹长度 a", "Crack length a") + " (mm)",
             ylabel=label("能量释放率 G", "Energy release rate G") + " (J/m²)")
    if summary["matched_records"]:
        g_ax.legend(frameon=False, loc="lower center", bbox_to_anchor=(0.5, 1), ncols=2)
    else:
        g_ax.set_visible(False)
        fig.text(0.5, 0.3, "matched_records = 0   |   frames.csv", ha="center")
    for ax in (fit_ax, err_ax, g_ax):
        ax.grid(axis="y", color="#d9e3ed")
        ax.set_axisbelow(True)
    fig.savefig(output / f"analysis-{language}.png", dpi=135)
    fig.savefig(output / f"analysis-{language}.svg")
    plt.close(fig)
```

analyze_csv.py

**analyze_csv.py**

```
"""M03 | Input: synchronized experimental records. No synthetic model parameters."""
import argparse
from pathlib import Path

from analysis import analyze, plot, report


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--calibration", type=Path, required=True)
    parser.add_argument("--experiment", type=Path, required=True)
    parser.add_argument("--width-mm", type=float, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--language", choices=("zh", "en"), default="en")
    args = parser.parse_args()
    if args.output.exists() and any(args.output.iterdir()):
        parser.error("Choose a new or empty output folder")
    try:
        points, records, summary = analyze(args.calibration, args.experiment,
                                           args.width_mm, args.output)
    except (OSError, ValueError) as exc:
        parser.error(str(exc))
    plot(args.output, args.language, points, records, summary)
    report(args.output, summary)
```

tests/test_analysis.py

**tests/test_analysis.py**

```
import tempfile
import unittest
from pathlib import Path

import analysis as dcb
from main import gel_check


def calibrate(k=1e-6, intercept=0.002):
    return [dict(crack_length_mm=a, force_N=p, crosshead_mm=p*(k*a**3+intercept))
            for a in (20, 30, 40, 50) for p in (2, 5, 8)]


def frame(i=0, **changes):
    row = dict(time_s=i, force_N=10, crack_length_mm=30, local_opening_mm=0.27,
               crosshead_mm=0.29, is_propagation="1")
    row.update(changes)
    return row


def run(*rows, width=20, cal=None):
    fit = dcb.fit_calibration(calibrate() if cal is None else cal)[0]
    return dcb.analyze_rows(rows, width, fit)


class DCB(unittest.TestCase):
    def test_reference_result_and_width(self):
        r, s = run(frame())
        self.assertAlmostEqual(r[0]["G_local_J_m2"], 6.75)
        self.assertAlmostEqual(r[0]["G_corrected_J_m2"], 6.75)
        self.assertAlmostEqual(r[0]["G_raw_J_m2"], 7.25)
        self.assertAlmostEqual(r[0]["G_derivative_J_m2"], 6.75)
        self.assertAlmostEqual(run(frame(), width=10)[0][0]["G_local_J_m2"], 13.5)

    def test_fit_with_load_steps_and_offset(self):
        table = calibrate()
        for row in table:
            row["crosshead_mm"] += 0.07
        fit, points, audit = dcb.fit_calibration(table + [dict(table[0], force_N=0)])
        self.assertEqual(fit["lengths"], 4)
        self.assertAlmostEqual(fit["C0_mm_N"], 0.002)
        self.assertTrue(audit[-1]["excluded"])
        self.assertTrue(all(abs(p["residual_mm_N"]) < 1e-12 for p in points))

    def test_compliance_correction_does_not_reset_displacement_zero(self):
        # Both observed channels include an offset. The first record is already loaded.
        cal = calibrate()
        for row in cal:
            row["crosshead_mm"] += 0.07
        rows, summary = run(frame(local_opening_mm=0.31, crosshead_mm=0.36),
                            frame(1, force_N=20, local_opening_mm=0.58,
                                  crosshead_mm=0.65), cal=cal)
        self.assertAlmostEqual(summary["calibration"]["C0_mm_N"], 0.002)
        for r, p, true_d in zip(rows, (10, 20), (0.27, 0.54)):
            factor = 1500 * p / (20 * 30)
            self.assertAlmostEqual(r["corrected_mm"], true_d + 0.07)
            self.assertAlmostEqual(r["G_local_J_m2"], factor * (true_d + 0.04))
            self.assertAlmostEqual(r["G_corrected_J_m2"], factor * (true_d + 0.07))
        zeroed, _ = run(frame(), frame(1, force_N=20, local_opening_mm=0.54,
                                       crosshead_mm=0.58), cal=cal)
        for r in zeroed:
            self.assertAlmostEqual(r["G_corrected_J_m2"], r["G_local_J_m2"])
            self.assertAlmostEqual(r["G_local_J_m2"], r["G_derivative_J_m2"])

    def test_bad_calibration(self):
        for cal in (calibrate()[:6], calibrate(k=0), [calibrate()[0]]*4):
            r, s = run(frame(), cal=cal)
            self.assertIsNone(r[0]["G_corrected_J_m2"])
            self.assertIsNone(r[0]["G_derivative_J_m2"])
            self.assertNotIn("common_means", s)

    def test_negative_intercept(self):
        r, s = run(frame(local_opening_mm=""), cal=calibrate(intercept=-0.002))
        self.assertLess(s["calibration"]["C0_mm_N"], 0)
        self.assertIsNone(r[0]["G_corrected_J_m2"])
        self.assertIsNone(r[0]["small_deflection"])
        self.assertIsNotNone(r[0]["G_derivative_J_m2"])
        self.assertNotIn("common_means", s)

    def test_missing_phase(self):
        f = frame()
        del f["is_propagation"]
        r, s = run(f)
        self.assertIsNotNone(r[0]["G_local_J_m2"])
        self.assertIn("phase_unknown", r[0]["excluded"])
        self.assertNotIn("common_means", s)

    def test_common_subset_and_gaps(self):
        r, s = run(frame(), frame(1, local_opening_mm=""), frame(2),
                   frame(3, crosshead_mm=""), frame(4, local_opening_mm="", crosshead_mm=""))
        self.assertEqual([i["included"] for i in r], [1,0,1,0,0])
        self.assertEqual(s["matched_records"], 2)
        self.assertEqual(r[1]["opening_source"], "corrected")
        self.assertIsNone(r[1]["G_local_J_m2"])
        self.assertTrue(r[1]["excluded"].startswith("unmatched"))
        self.assertIsNone(r[4]["small_deflection"])

    def test_single_channel(self):
        for missing, available in (("crosshead_mm", "local"), ("local_opening_mm", "corrected")):
            f = frame()
            del f[missing]
            r, s = run(f)
            self.assertEqual(r[0]["opening_source"], available)
            self.assertEqual(r[0]["included"], 1)
            self.assertEqual(len(s["common_means"]), 2 if available == "local" else 3)

    def test_force_and_tip(self):
        r, s = run(frame(force_N=0), frame(1, force_N=-1), frame(2, crack_length_mm=""),
                   frame(3, force_N="nan"), frame(4, crack_length_mm=0))
        self.assertEqual(len(r), 5)
        self.assertEqual(r[0]["G_local_J_m2"], 0)
        self.assertTrue(all(x["excluded"] for x in r))
        self.assertTrue(all(x["G_derivative_J_m2"] is None for x in r[1:]))
        self.assertNotIn("common_means", s)

    def test_boundaries(self):
        r, s = run(frame(crack_length_mm=20), frame(1, crack_length_mm=50),
                   frame(2, crack_length_mm=51, local_opening_mm=""),
                   frame(3, local_opening_mm=3), frame(4, local_opening_mm=3.001))
        self.assertEqual([x["included"] for x in r], [1,1,0,1,0])
        self.assertIsNone(r[2]["G_corrected_J_m2"])
        self.assertIsNone(r[2]["G_derivative_J_m2"])
        self.assertIsNone(r[2]["small_deflection"])

    def test_invalid_input(self):
        for t in (0, -1, "nan", "", "inf"):
            with self.assertRaises(ValueError):
                run(frame(), frame(t))
        for w in (0, -1, float("nan"), float("inf")):
            with self.assertRaises(ValueError):
                run(frame(), width=w)
        with self.assertRaises(ValueError):
            run(frame(is_propagation="yes"))
        with self.assertRaises(ValueError):
            run(dict(time_s=0, force_N=2, crack_length_mm=20))

    def test_gel(self):
        with tempfile.TemporaryDirectory() as folder:
            gel = gel_check(Path(folder))
        self.assertAlmostEqual(gel["analytical_J_m2"], 112.5)
        self.assertAlmostEqual(gel["numeric_J_m2"], 112.5, places=3)
        self.assertAlmostEqual(gel["from_percent_J_m2"], gel["numeric_J_m2"])

    def test_replay(self):
        folder = Path(__file__).resolve().parents[1]/"example_data"
        with tempfile.TemporaryDirectory() as tmp:
            _, r, summary = dcb.analyze(folder/"calibration.csv", folder/"experiment.csv",
                                       20, Path(tmp))
            self.assertEqual([x["record"] for x in r if x["included"]], list(range(75,295)))
            self.assertEqual([round(v) for v in summary["common_means"].values()],
                             [300, 316, 298, 297])
            self.assertNotIn("synthetic_model", summary)
            self.assertEqual((Path(tmp)/"experiment.csv").read_bytes(),
                             (folder/"experiment.csv").read_bytes())


if __name__ == "__main__":
    unittest.main()
```

requirements.txt

**requirements.txt**

```
numpy==2.4.6
matplotlib==3.10.9
```

#### Analyzing your own data

Use the CSV analysis entry point to process synchronized experimental records. Prepare compliance calibration and experimental data following the example files, and supply the actual specimen dimensions. Identify the propagation stage using synchronized crack images and mechanical records. Missing measurements are not automatically treated as known quantities.

Ensure that displacement measurements have been properly zeroed before importing data. System compliance correction does not remove initial displacement offsets, and the program does not automatically reset the first record to zero.

[Download example CSV data](https://ml-biomat.com/static/tutorials/experimental-methods/downloads/M03-example-data.zip)[View complete calculation results](https://ml-biomat.com/static/tutorials/experimental-methods/downloads/M03-results.zip)

View instructions and data format

#### 1. What does this program do?

This program accompanies the ML-Biomat experimental characterization tutorial M03, Fracture Experiments: Why Do Cracks Grow?

It connects force, displacement, and crack-length records from double cantilever beam (DCB) experiments with compliance calibration and energy release rate calculations. Its purpose is to help you understand how fracture parameters are obtained from experimental records and how measurement errors and model assumptions influence the results.

Start by running the complete teaching example. Examine the input data, calculation process, and output files before attempting to analyze your own experimental records. You do not need to modify any mechanical equations during your first run.

The program also includes a separate ideal elastic hydrogel example demonstrating numerical integration and unit conversion in pure-shear fracture experiments.

All example data supplied with this program are synthetic teaching data, not experimental measurements of actual materials.

#### 2. Installation and execution

Extract the downloaded archive and enter the M03-revised directory. Make sure Python is installed, then install the required dependencies:

```
python -m pip install -r requirements.txt
```

Run the teaching example with English figures:

```
python main.py --output output-en --language en
```

To generate Chinese figures:

```
python main.py --output output-zh --language zh
```

The program generates synthetic data, performs compliance calibration and energy release rate calculations, and saves the results to the specified output directory.

The output directory must either be empty or not yet exist. Existing analysis results will not be overwritten.

This version has been tested with Python 3.14.3, NumPy 2.4.6, and Matplotlib 3.10.9.

Chinese figures require a supported Chinese font, such as Microsoft YaHei, Noto Sans CJK SC, PingFang SC, or SimHei. English figures do not require Chinese fonts.

#### 3. What should you examine first?

Rather than immediately opening the source code, begin by examining the files generated in the output directory.

| File | What it contains |
| --- | --- |
| `calibration.csv` | Compliance calibration inputs at different crack lengths |
| `experiment.csv` | Synchronized force, displacement, and crack-length records |
| `calibration_audit.csv` | Excluded calibration records and their exclusion reasons |
| `fit.csv` | Compliance fitting results and residuals |
| `frames.csv` | Frame-by-frame calculations and screening results |
| analysis-en.png / .svg | Calibration, residuals, and displacement-based calculation comparisons |
| `summary.json` | Fitted parameters, valid record counts, and statistical results |

In Chinese mode, the figure files are named analysis-zh.png and analysis-zh.svg.

Start with experiment.csv and observe how force and opening change as the crack grows. Next, examine fit.csv to understand how the compliance relationship is established. Finally, compare frames.csv with the analysis figure to understand why different displacement measurements can produce different energy release rates.

#### 4. Understanding compliance calibration

For an ideal double cantilever beam, specimen compliance is proportional to the cube of crack length. If the testing machine and fixtures introduce approximately constant additional compliance, the measured total compliance can be expressed as:

C_{total}(a) = ka³ + C₀

Here, k describes how specimen compliance changes with crack length, while C₀ represents the constant system compliance in the model.

The program estimates these parameters using low-force calibration records at different crack lengths.

The main columns in fit.csv are:

| Column | Meaning |
| --- | --- |
| `C_mm_N` | Calibrated compliance, mm/N |
| `fitted_mm_N` | Fitted compliance, mm/N |
| `residual_mm_N` | Difference between calibrated and fitted compliance, mm/N |

When examining the fit, consider not only how closely the curve follows the calibration points but also whether the residuals exhibit systematic patterns. Residuals that consistently increase, decrease, or follow another recognizable trend may indicate that the compliance model is unsuitable for the data.

The program does not use an arbitrary goodness-of-fit threshold to guarantee model validity. A successful fit must still be evaluated against specimen geometry, experimental conditions, and residual behavior.

If the fitted system compliance is negative, the program does not forcibly replace it with zero. The corresponding displacement correction and primary statistics are suspended. Diagnostic results from the compliance derivative method may remain available if the fitted slope coefficient is valid.

#### 5. Understanding the energy release rate calculations

The program provides four calculation routes.

| Output column | Calculation method |
| --- | --- |
| `G_local_J_m2` | Local specimen opening |
| `G_raw_J_m2` | Uncorrected crosshead displacement |
| `G_corrected_J_m2` | Crosshead displacement corrected for system compliance |
| `G_derivative_J_m2` | Compliance derivative |

The first three methods use the same ideal DCB equation:

G = 3Pδ / (2Ba)

Only the displacement input changes between these methods.

System compliance correction is performed using:

δ_{corrected} = δ_{crosshead} − PC₀

The fourth method calculates the energy release rate from the compliance derivative:

G = [P² / (2B)] (dC/da)

Here, P is the force magnitude applied to each arm, B is specimen width, a is crack length, and δ is the relative opening increment between the specimen loading points.

When force and length are expressed in N and mm, these equations give G in N/mm. The program multiplies the results by 1000 to report energy release rates in J/m².

The uncorrected crosshead displacement calculation is included primarily to demonstrate measurement-location bias. It should not be interpreted as an equally reliable alternative to calculations based on actual specimen opening.

#### 6. Why are some records excluded from the statistics?

Not every experimental record satisfies the assumptions required by the calculation model. The program retains the complete input records but restricts its primary comparison to common valid records satisfying the following conditions:

- The record is identified as belonging to the crack propagation stage.
- Crack length lies within the calibration range.
- The record passes the small-deflection screening criterion.
- All measurements required by the calculation routes being compared are available and valid.

The small-deflection screening criterion uses the ratio of arm-tip deflection to free beam length, δ/(2a), with a threshold of 5% for this tutorial.

This is a conservative teaching criterion, not a universal guarantee that all ideal beam assumptions are satisfied.

The program preferentially uses measured local opening for this screening. If local opening is unavailable, a valid corrected opening may be used instead. If specimen opening cannot be reliably established, the screening status remains unverified, and the record is excluded from the primary statistics.

The following columns in frames.csv allow you to trace these decisions:

| Column | Meaning |
| --- | --- |
| `record` | Original data record number, starting at 1 and excluding the header |
| `is_propagation` | Whether the record belongs to the propagation stage |
| `in_range` | Whether crack length lies within the calibration range |
| `opening_source` | Opening measurement used for deflection screening |
| `deflection_ratio` | Ratio of arm-tip deflection to free beam length |
| `small_deflection` | 1: passes; 0: fails; blank: unverified |
| `corrected_mm` | Corrected specimen opening |
| `included` | Whether the record is included in the primary statistics |
| `excluded` | Reason for exclusion |

Primary statistics for different calculation methods are based on common valid records. This prevents differences in sample selection from introducing additional bias into the comparison.

#### 7. What results should the teaching example produce?

The synthetic DCB model assumes a constant fracture resistance of 300 J/m² and generates stable crack growth under increasing opening displacement. Reproducible measurement noise is introduced using random seed 1903.

The model parameters are:

| Parameter | Value |
| --- | --- |
| Young's modulus | 70 GPa |
| Specimen width | 20 mm |
| Thickness of each arm | 2 mm |
| Initial crack length | 30 mm |
| Constant system compliance | 0.003 mm/N |

Calibration displacements are reconstructed from the original compliance values using a prescribed teaching force of 5 N. Experimental timestamps are constructed using a uniform time step of 0.01 s. Synthetic crosshead displacement is obtained by adding system deformation to the noisy local opening measurement from the same record.

These quantities are constructed for teaching purposes and are not original instrument measurements.

The complete example contains 400 experimental records, of which 220 satisfy the primary comparison criteria.

The approximate mean energy release rates are:

| Method | Mean G (J/m²) |
| --- | --- |
| Local opening | 300 |
| Uncorrected crosshead displacement | 316 |
| Corrected crosshead displacement | 298 |
| Compliance derivative | 297 |

Focus on the systematic overestimation caused by uncorrected crosshead displacement and the improved agreement between calculation routes after correction, rather than which method most closely approaches 300 to several decimal places.

The model reference values are stored in calibration_truth.csv and truth.csv. They are available only for checking the synthetic example. Such predefined reference values are not available in actual experiments.

#### 8. Analyzing your own data

The program provides a separate CSV analysis entry point. Prepare two data files containing compliance calibration records and synchronized experimental records.

First, try running the supplied example CSV files:

```
python analyze_csv.py --calibration example_data/calibration.csv --experiment example_data/experiment.csv --width-mm 20 --output output-csv --language en
```

Once this example runs successfully, replace the two CSV paths and specimen width with your own experimental conditions.

Specimen width must be explicitly supplied. Do not automatically reuse the example value of 20 mm.

##### Compliance calibration data

The calibration file must be a comma-separated CSV file encoded in UTF-8, with the following columns:

| Column | Requirement |
| --- | --- |
| `crack_length_mm` | Crack length, mm |
| `force_N` | Force magnitude on each arm, N |
| `crosshead_mm` | Crosshead displacement, mm |
| `local_opening_mm` | Local specimen opening, mm, optional |

At least three distinct valid crack lengths are required.

If only one valid calibration record is available at a particular crack length, compliance is estimated from the displacement-to-force ratio. This requires an appropriate measurement zero and linear elastic behavior.

If multiple records are available at the same crack length, they must contain different positive force values so that the displacement–force slope can be fitted.

Optional local opening records are retained but are not used in the total compliance fit performed by this program.

##### Experimental data

| Column | Requirement |
| --- | --- |
| `time_s` | Synchronized time in seconds, finite and strictly increasing |
| `crack_length_mm` | Current crack length, mm |
| `force_N` | Current force magnitude on each arm, N |
| `local_opening_mm` | Local specimen opening, mm, optional |
| `crosshead_mm` | Crosshead displacement, mm, optional |
| `is_propagation` | Propagation-stage indicator: 1, 0, or blank; optional |

At least one of the two displacement columns must be provided. Unmeasured quantities should remain missing rather than being replaced with fabricated measurements.

Before importing your own experimental data, ensure that both local opening and crosshead displacement have been properly zeroed and represent displacement increments relative to the initial reference state, rather than absolute positions reported by the instruments. System compliance correction removes additional load-dependent deformation of the experimental system but does not eliminate initial displacement offsets. The program does not automatically reset the first record to zero because the specimen may already be loaded when recording begins. Establish the appropriate displacement reference using the initial experimental state and instrument calibration.

Identify the propagation stage using synchronized crack images and mechanical records. The program does not automatically identify crack initiation in actual experiments.

If propagation-stage information is unavailable, frame-by-frame calculations can still be examined, but propagation-stage means will not be reported.

The program does not automatically reconstruct missing crack-tip positions or synchronize signals from different instruments. Invalid timestamps or propagation-stage indicators must be corrected before analysis.

Zero-force records may retain a corresponding zero energy release rate but are excluded from the primary statistics. Negative forces, missing crack-tip positions, and other unsuitable records are retained with their exclusion information.

Only calculation routes supported by the available measurements are used. Missing measurement channels are not artificially reconstructed.

#### 9. Hydrogel integration and unit checks

The teaching example also generates gel.csv, which demonstrates energy calculations for an ideal elastic hydrogel.

For an incompressible Neo-Hookean material under ideal pure-shear deformation:

S(λ) = μ(λ − λ^{−3})

W(λ) = (μ / 2) (λ² + λ^{−2} − 2)

Numerically integrating nominal stress up to the critical stretch gives the corresponding stored energy density. Multiplying this density by the initial grip separation gives the initiation energy:

G_{c} = H₀W(λ_{c})

The example uses a shear modulus of 10 kPa, an initial grip separation of 10 mm, and a critical stretch of 2. Both numerical integration and the analytical expression should give approximately 112.5 J/m².

If strain is expressed as a percentage in the original data, divide it by 100 before integration to obtain dimensionless strain. Otherwise, the calculated energy density will be overestimated by a factor of 100.

For actual materials exhibiting significant viscoelasticity, damage, or loading–unloading hysteresis, loading work cannot automatically be interpreted entirely as recoverable elastic energy.

This example is intended to check numerical integration and unit conversion under ideal elastic assumptions.

#### 10. Tests and limitations

To run the accompanying tests, execute the following command in the project directory:

```
python -m unittest discover -s tests -v
```

The tests cover compliance calibration, input validation, missing measurements, screening boundaries, matched-record comparisons, CSV replay, and hydrogel integration.

This program is a teaching tool for understanding fracture experiments and computational analysis. It is not a universal fracture analysis package applicable to every material and specimen geometry.

When analyzing your own data, independently assess the validity of the linear elastic assumptions, small-deflection approximation, crack path, compliance model, and crack-area convention.

Successful program execution and passing tests do not, by themselves, establish the physical validity of an experimental analysis.

### How can we assess the reliability of the calculated results?

Begin by checking units. When N and mm are used as the basic units in the double cantilever beam equations, the calculated energy release rate is generally expressed in N/mm and must be multiplied by 1000 to obtain J/m². In hydrogel pure-shear experiments, integrating nominal stress with respect to stretch gives loading work per unit reference volume. If strain is expressed as a percentage in the original data, divide it by 100 before integration to obtain dimensionless strain; otherwise, the calculated energy density will be overestimated by a factor of 100.

The ideal elastic hydrogel example in the program provides an independent computational check. Numerical integration of discrete nominal stress–stretch data can be compared with the analytical stored energy expression of the Neo-Hookean model. Both methods should give an initiation energy of approximately 112.5 J/m². This comparison primarily checks the integration method, data range, and unit conversions; it does not demonstrate that an actual hydrogel necessarily has the same fracture energy.

Next, use the proportional relationships in the equations to identify the measurements requiring particular attention. Consider the ideal double cantilever beam equation expressed in terms of force, crack length, and beam dimensions. With all other quantities held constant, overestimating force by 1% increases the calculated energy release rate by approximately 2%. Overestimating crack length by 1% has a similar effect, whereas overestimating arm thickness by 1% decreases the result by approximately 3%. These simple relationships help identify which physical quantities should be measured most carefully.

These proportional relationships do not constitute a complete uncertainty analysis. Measurement errors may be correlated; for example, crack length and specimen dimensions may rely on the same image calibration. Compliance fitting can also be affected jointly by measurement noise, calibration range, and model selection. In actual research, repeated experiments, independent calibration, and appropriate uncertainty analysis are therefore needed to assess the reliability of the results.

Finally, check whether the crack-area definition is consistent with the fracture model being used. For a crack following a tortuous path, the actual newly created surface area may exceed the projected area calculated along the macroscopic propagation direction. The energy release rate in this lesson is normalized by projected crack area. If the research objective is to understand toughening mechanisms such as fracture-surface roughening or crack deflection, the actual surface area can also be measured, but both area definitions must be stated explicitly and must not be silently interchanged between calculations.

Through this computational exercise, we aim to establish a fundamental habit for experimental data analysis: first confirm the physical meaning of the measured quantities, then select an appropriate model and equations, and finally examine whether the results are excessively sensitive to measurement errors, calibration limits, or model assumptions. A program that runs successfully does not necessarily produce physically meaningful results.

Archive: Original program and computational figures

The original program is retained for version traceability. It compares compliance derivative results containing measurement noise with crosshead displacement estimates based on idealized data, so the entire difference cannot be attributed solely to displacement measurement location. Its propagation-stage statistics also do not exclude all records outside the calibration range and small-deflection screening limits. Use the revised program for the computational exercise.

[Download the original program](https://ml-biomat.com/static/tutorials/experimental-methods/downloads/M03.zip)

View the original computational figures

[Figure 1](https://ml-biomat.com/static/tutorials/experimental-methods/figures/c89ff309956913a6ea48c303.svg) [Figure 2](https://ml-biomat.com/static/tutorials/experimental-methods/figures/dffbf7221565c5c2e57e61e7.svg) [Figure 3](https://ml-biomat.com/static/tutorials/experimental-methods/figures/c55d3f2a6e44a6ae66c8165c.svg) [Figure 4](https://ml-biomat.com/static/tutorials/experimental-methods/figures/c4a9ad17ba6591f31899fadd.svg) [Figure 5](https://ml-biomat.com/static/tutorials/experimental-methods/figures/adae622fc34457827c8a5d95.svg)

### Complete Python: compliance, crack growth and gel energy

Retain force, opening, crack position and energy calculations; compare control and system compliance.

```
"""Fracture analysis: elastic DCB compliance and a separate pure-shear gel model.
All records are constructed with specified mechanics and a fixed random seed.
python main.py --output results --language en
"""
from pathlib import Path
import argparse,json
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle,Polygon,Ellipse

E=70000.;B=20.;h=2.;a0=30.;Gc=.3
def compliance(a):return 8*np.asarray(a)**3/(E*B*h**3)
def release(P,a):return 12*np.asarray(P)**2*np.asarray(a)**2/(E*B**2*h**3)
def force_critical(a):return np.sqrt(Gc*E*B**2*h**3/(12*np.asarray(a)**2))
def gel_stress(lam,mu=10.):return mu*(np.asarray(lam,dtype=float)-np.asarray(lam,dtype=float)**-3)
def gel_energy(lam,mu=10.):return .5*mu*(np.asarray(lam,dtype=float)**2+np.asarray(lam,dtype=float)**-2-2)

def main():
    p=argparse.ArgumentParser();p.add_argument('--output',required=True,type=Path);p.add_argument('--language',choices=['zh','en'],default='en');v=p.parse_args();o=v.output;o.mkdir(parents=True,exist_ok=True);tr=lambda z,e:z if v.language=='zh' else e
    plt.rcParams.update({'font.family':['Microsoft YaHei','DejaVu Sans'],'font.size':11,'svg.fonttype':'none','axes.spines.top':False,'axes.spines.right':False,'figure.facecolor':'#fbfcfc','savefig.facecolor':'#fbfcfc','text.color':'#18344a'})
    blue='#186c94';green='#188777';orange='#d27839';purple='#8a5d92'
    def save(f,n):f.savefig(o/f'{n}-{v.language}.svg',bbox_inches='tight');f.savefig(o/f'{n}-{v.language}.png',bbox_inches='tight',dpi=150);plt.close(f)
    rng=np.random.default_rng(1903);acal=np.linspace(25,65,9);Csys=.003;Cobs=(compliance(acal)+Csys)*(1+rng.normal(0,.007,len(acal)));kfit,cfit=np.linalg.lstsq(np.c_[acal**3,np.ones_like(acal)],Cobs,rcond=None)[0]
    d0=float(force_critical(a0)*compliance(a0));delta=np.linspace(.05,8,400);crack=np.maximum(a0,(3*E*h**3*delta**2/(16*Gc))**.25);force=delta/compliance(crack);stage=delta+Csys*force
    Pobs=force+rng.normal(0,.15,len(force));dobs=delta+rng.normal(0,.003,len(delta));aobs=crack+rng.normal(0,.12,len(crack));Gobs=Pobs**2/(2*B)*3*kfit*aobs**2*1000;Gexact=release(force,crack)*1000
    post=delta>=d0;Gmean=float(np.mean(Gobs[post]));naive=3*force*stage/(2*B*crack)*1000
    lam=np.linspace(1,2.5,601);sig=gel_stress(lam);critical=lam<=2;Wnum=float(np.trapezoid(sig[critical],lam[critical]));Ggel=Wnum*10
    summary={'analytic_C30_mm_N':float(compliance(30)),'analytic_Pinit_N':float(force_critical(30)),'analytic_delta_init_mm':d0,'specified_Gc_J_m2':300.,'fitted_compliance_cubic_mm_m2N':float(kfit),'fitted_system_compliance_mm_N':float(cfit),'mean_propagation_G_J_m2':Gmean,'naive_G_at_initiation_J_m2':float(3*force_critical(a0)*(d0+Csys*force_critical(a0))/(2*B*a0)*1000),'gel_energy_density_at_lambda2_kPa':float(gel_energy(2)),'gel_G_exact_J_m2':112.5,'gel_G_numeric_J_m2':Ggel,'critical_stress_a1mm_MPa':float(np.sqrt(500*3e9/(np.pi*.001))/1e6),'critical_stress_a4mm_MPa':float(np.sqrt(500*3e9/(np.pi*.004))/1e6)}
    (o/'summary.json').write_text(json.dumps(summary,indent=2),encoding='utf8');np.savetxt(o/'data.csv',np.c_[delta,stage,Pobs,dobs,aobs,Gobs,Gexact,naive],delimiter=',',header='specimen_opening_mm,stage_travel_mm,observed_load_N,observed_opening_mm,observed_crack_mm,estimated_G_J_m2,exact_G_J_m2,uncorrected_stage_G_J_m2',comments='');np.savetxt(o/'compliance.csv',np.c_[acal,Cobs,compliance(acal)+Csys,kfit*acal**3+cfit],delimiter=',',header='crack_mm,observed_total_compliance_mm_N,true_total_compliance_mm_N,fitted_total_compliance_mm_N',comments='');np.savetxt(o/'gel.csv',np.c_[lam,sig,gel_energy(lam),gel_energy(lam)*10],delimiter=',',header='stretch,nominal_stress_kPa,stored_energy_kPa,pure_shear_G_J_m2',comments='')
    f,ax=plt.subplots(1,3,figsize=(13,4.7))
    for x in ax:x.set(xlim=(0,10),ylim=(0,9));x.axis('off')
    ax[0].add_patch(Rectangle((1,2),8,5,facecolor='#d6e8ef',edgecolor=blue,lw=2));ax[0].plot([3,7],[4.5,4.5],color='#233f51',lw=3)
    for xx in [2,5,8]:
        ax[0].annotate('',(xx,8),(xx,7),arrowprops={'arrowstyle':'->','color':orange});ax[0].annotate('',(xx,1),(xx,2),arrowprops={'arrowstyle':'->','color':orange})
    ax[0].text(5,.2,tr('1921  Griffith：裂纹与能量','1921  Griffith: cracks and energy'),ha='center',fontsize=10);ax[0].set_title(tr('a  小缺口改变破坏载荷','a  A flaw changes failure load'),fontsize=12)
    ax[1].add_patch(Rectangle((1,2),8,5,facecolor='#d0e9e2',edgecolor=green,lw=2));ax[1].add_patch(Polygon([(1,4),(5,4.5),(1,5)],facecolor='white'));ax[1].plot([1,5,1],[4,4.5,5],color='#233f51',lw=2);ax[1].text(5,.2,tr('1953  Rivlin–Thomas：撕裂能','1953  Rivlin–Thomas: tearing energy'),ha='center',fontsize=10);ax[1].set_title(tr('b  大变形橡胶也能算能量','b  Energy for large rubber deformation'),fontsize=11)
    for xx in np.linspace(1.5,8.5,6):
        yy=np.linspace(2,7,100);ax[2].plot(xx+.15*np.sin(yy*5),yy,color=green,lw=1.6)
    for yy in [3,4,5,6]:ax[2].plot([1.5,8.5],[yy,yy],color=blue,alpha=.6)
    ax[2].add_patch(Polygon([(1,4),(5,4.5),(1,5)],facecolor='#fbfcfc'));ax[2].plot([1,5,1],[4,4.5,5],color='#233f51',lw=2);ax[2].add_patch(Ellipse((5.7,4.5),3.2,4,facecolor=orange,alpha=.13,edgecolor=orange));ax[2].text(5,.2,tr('网络桥联与周围耗散','Network bridging and surrounding dissipation'),ha='center',fontsize=10);ax[2].set_title(tr('c  裂尖附近不只产生新表面','c  More than new surfaces at a tip'),fontsize=11);f.tight_layout();save(f,'history')
    f,ax=plt.subplots(1,2,figsize=(12,4.8));x=ax[0];x.set(xlim=(0,11),ylim=(-3.5,3.5));x.axis('off');s=np.linspace(0,7,120);bend=(7-s)**2*(14+s)/686
    x.fill_between(s,.15+bend,.7+bend,color=blue,alpha=.3);x.fill_between(s,-.15-bend,-.7-bend,color=blue,alpha=.3);x.add_patch(Rectangle((7,-.7),3,1.4,facecolor='#d0e9e2',edgecolor=green));x.plot([0,7],[.15,-.0],color='#657f8d',ls='--');x.plot([0,7],[-.15,0],color='#657f8d',ls='--')
    for sign in [-1,1]:
        x.annotate('',(0,sign*3),(0,sign*1.7),arrowprops={'arrowstyle':'->','color':orange});x.text(.2,sign*2.5,'P',color=orange)
    x.annotate('',(0,-2.5),(7,-2.5),arrowprops={'arrowstyle':'<->','color':'#18344a'});x.text(3.5,-2.9,'a',ha='center');x.annotate('',(.5,1.15),(.5,-1.15),arrowprops={'arrowstyle':'<->'});x.text(.8,0,'δ',va='center');x.text(8.5,1.4,tr('每臂厚 h；出平面宽 B','Arm thickness h; out-of-plane width B'),ha='center',fontsize=9);x.set_title(tr('a  双悬臂梁：P 是每一侧的力','a  DCB: P is the force on each arm'),fontsize=12)
    xx=np.linspace(0,d0,100);yy=xx/compliance(a0);ax[1].fill_between(xx,0,yy,color=blue,alpha=.2);ax[1].plot(xx,yy,color=blue);ax[1].text(.45,12,tr('储能 = 三角形面积','Stored energy = triangular area'));ax[1].set(xlabel=tr('相对开口 δ / mm','Relative opening δ / mm'),ylabel=tr('载荷 P / N','Load P / N'),title=tr('b  裂纹不增长时，梁像弹簧','b  Before growth, the beams act as a spring'));f.tight_layout();save(f,'geometry')
    f,ax=plt.subplots(2,2,figsize=(12,8));fine=np.linspace(25,65,150);ax[0,0].scatter(acal,Cobs,color=orange,label=tr('构造观测','Constructed observations'));ax[0,0].plot(fine,kfit*fine**3+cfit,color=blue,label=tr('立方项 + 系统柔度','Cubic term + system compliance'));ax[0,0].set(xlabel=tr('裂纹长度 a / mm','Crack length a / mm'),ylabel=tr('总柔度 / mm/N','Total compliance / mm/N'),title=tr('a  标定裂纹与柔度','a  Calibrate crack length and compliance'));ax[0,0].legend(fontsize=9)
    ax[0,1].plot(delta,Pobs,color=blue,lw=1,label=tr('构造力观测','Constructed force observations'));ax[0,1].axvline(d0,color=orange,ls='--',label=tr('起裂','Initiation'));ax[0,1].set(xlabel=tr('试样开口 / mm','Specimen opening / mm'),ylabel=tr('载荷 / N','Load / N'),title=tr('b  力下降时裂纹仍在增长','b  Crack growth accompanies falling load'));ax[0,1].legend(fontsize=9)
    ax[1,0].plot(delta,aobs,color=green,lw=1);ax[1,0].axvline(d0,color=orange,ls='--');ax[1,0].set(xlabel=tr('试样开口 / mm','Specimen opening / mm'),ylabel=tr('裂纹长度 / mm','Crack length / mm'),title=tr('c  与力同步的裂纹记录','c  Crack record synchronised with load'))
    ax[1,1].scatter(aobs[post]-a0,Gobs[post],s=8,color=blue,alpha=.45,label=tr('柔度导数法','Compliance derivative'));ax[1,1].plot(crack[post]-a0,naive[post],color=orange,label=tr('误用横梁位移','Uncorrected stage travel'));ax[1,1].axhline(300,color=green,ls='--',label=tr('规定阻力','Specified resistance'));ax[1,1].set(xlabel=tr('裂纹增量 / mm','Crack extension / mm'),ylabel='G / J m⁻²',title=tr('d  稳定扩展的能量分析','d  Energy during stable propagation'));ax[1,1].legend(fontsize=9);f.tight_layout();save(f,'analysis')
    f,ax=plt.subplots(1,2,figsize=(12,4.8));aa=np.linspace(20,75,250);Pc=force_critical(a0);Gload=release(Pc,aa)*1000;Gdisp=release(d0/compliance(aa),aa)*1000;ax[0].plot(aa,Gload,color=orange,label=tr('保持起裂载荷','Hold initiation load'));ax[0].plot(aa,Gdisp,color=blue,label=tr('保持起裂开口','Hold initiation opening'));ax[0].axhline(300,color=green,ls='--',label=tr('阻力300 J/m²','Resistance 300 J/m²'));ax[0].scatter([30],[300],color='#18344a');ax[0].set(xlim=(25,60),ylim=(0,1300),xlabel=tr('裂纹长度 / mm','Crack length / mm'),ylabel='G / J m⁻²',title=tr('a  加载控制决定增长趋势','a  Loading control changes the trend'));ax[0].legend(fontsize=9)
    flaw=np.linspace(.1,5,250);sc=np.sqrt(500*3e9/(np.pi*flaw/1000))/1e6;ax[1].plot(flaw,sc,color=purple);ax[1].scatter([1,4],np.sqrt(500*3e9/(np.pi*np.array([.001,.004])))/1e6,color=orange);ax[1].set(xlabel=tr('中心裂纹半长 a / mm','Centre-crack half-length a / mm'),ylabel=tr('临界远场应力 / MPa','Critical remote stress / MPa'),title=tr('b  E=3 GPa，Gc=500 J/m²，Y=1','b  E=3 GPa, Gc=500 J/m², Y=1'));f.tight_layout();save(f,'stability')
    f,ax=plt.subplots(1,2,figsize=(12,4.8));ax[0].plot(lam,sig,color=green);ax[0].fill_between(lam[critical],0,sig[critical],color=green,alpha=.25);ax[0].axvline(2,color=orange,ls='--');ax[0].set(xlabel=tr('伸长比 λ','Stretch λ'),ylabel=tr('名义拉应力 / kPa','Nominal tensile stress / kPa'),title=tr('a  无缺口纯剪切条带的储能','a  Stored energy in an unnotched strip'));ax[0].text(1.12,2,'W(2) = 11.25 kPa')
    ax[1].plot(lam,gel_energy(lam)*10,color=blue);ax[1].axhline(112.5,color=orange,ls='--');ax[1].scatter([2],[112.5],color=orange);ax[1].set(xlabel=tr('缺口试样临界伸长比 λc','Critical stretch of notched strip λc'),ylabel=tr('能量释放率 / J m⁻²','Energy release rate / J m⁻²'),title=tr('b  H₀=10 mm，G=H₀W','b  H₀=10 mm, G=H₀W'));f.tight_layout();save(f,'gel')
    print(json.dumps(summary))
if __name__=='__main__':main()
```

## 8. How can fracture experiments answer practical questions about damage tolerance?

Suppose we are developing a soft hydrogel dressing. Conventional tensile tests show that the new material can withstand greater deformation. During practical use, however, the dressing may tear from a small cut at its edge or gradually detach from the skin. Both processes appear to involve a loss of structural integrity, but they represent different scientific problems. The former concerns fracture within the hydrogel, whereas the latter concerns adhesion and interfacial separation between the material and the skin. Before choosing an experimental method, we must first identify which failure process we intend to investigate.

### First identify where the crack propagates

In a structure composed of multiple materials, a crack does not necessarily follow its intended path. For example, when two materials are joined by an adhesive layer and subsequently separated, three different outcomes are possible: the crack propagates along the adhesive–substrate interface, passes through the adhesive itself, or fractures the substrate material. Even if these experiments produce similar force curves, they may represent entirely different failure mechanisms.

Examining the fracture surfaces is therefore an important part of the experiment. Adhesive residues on both separated surfaces may indicate fracture within the adhesive layer. A relatively clean surface on one side, with most of the adhesive remaining on the other, may instead indicate interfacial separation. These observations provide preliminary evidence of the crack path, which should be interpreted together with microscopy, material composition, and observations of crack growth.

In addition to identifying where the crack propagates, we need to understand how the material on either side moves relative to the other. Fracture mechanics commonly distinguishes three fundamental modes of local crack deformation. Mode I is the opening mode, in which the two sides separate perpendicular to the crack plane. Mode II is the in-plane shear mode, in which the two sides slide relative to one another within the crack plane and perpendicular to the crack front. Mode III is the antiplane shear mode, in which relative displacement occurs parallel to the crack front.

![Crack paths and local fracture modes. A: Cracks in bonded structures may propagate through the substrate, along a material interface, or within the adhesive. B: Opening, in-plane shear, and antiplane shear modes are distinguished by the relative displacement of material on either side of the crack with respect to the crack plane and crack front. Actual crack paths may deviate, and local deformation may involve multiple fracture modes.](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/d97e02c94d415a1ec849ba48.svg?v=d97e02c94d41)

Figure 7Crack paths and local fracture modes. A: Cracks in bonded structures may propagate through the substrate, along a material interface, or within the adhesive. B: Opening, in-plane shear, and antiplane shear modes are distinguished by the relative displacement of material on either side of the crack with respect to the crack plane and crack front. Actual crack paths may deviate, and local deformation may involve multiple fracture modes.

Cracks in practical structures may experience several deformation modes simultaneously, a situation known as mixed-mode fracture. For example, when a flexible attached layer separates from a curved substrate, both opening and shear may occur near the crack tip. The overall loading direction of the testing machine alone is therefore insufficient to determine the local fracture mode, and resistance measured under one loading mode cannot automatically be applied to another.

### Choose the experimental method according to the scientific question

If the objective is to compare the resistance of two soft hydrogels to internal crack growth, the pure-shear fracture test introduced in Section 6 may be an appropriate choice. The cracked specimen identifies the initiation condition, while the unnotched specimen provides the corresponding deformation-energy information. Specimen dimensions, initial crack length, and material dissipation must also be examined to determine whether the selected analysis method is appropriate. If the two hydrogels exhibit different levels of loading hysteresis, further investigation is needed to understand which dissipative contributions are included in the measured fracture energy.

If the objective is to improve bonding between two layers of a composite, the double cantilever beam test introduced in Sections 2–5 may be appropriate. An initial crack can be introduced near the interface, its growth observed under opening loads, and the energy release rate calculated using compliance calibration. However, placing the initial crack at the interface does not guarantee that subsequent growth remains there. If the crack deviates into an adjacent material, the measured result cannot simply be interpreted as the fracture resistance of the interface itself.

Peel tests may also be considered for flexible films, coatings, and attached layers. These tests often more closely resemble how such materials separate in practice. However, the measured peel force may reflect not only interfacial separation but also film bending, stretching, plastic deformation, and viscoelastic dissipation. Peel force and interfacial fracture energy therefore cannot be treated as equivalent physical quantities under all conditions.

Now consider biological tissues with pronounced fibre orientation. A crack propagating along the fibres may primarily involve separation between them, whereas a crack crossing the fibres may involve fibre rupture, pull-out, or bridging. Even specimens obtained from the same type of tissue may exhibit different fracture resistance depending on their sampling orientation. Sampling direction is therefore not a minor experimental detail but an important variable for investigating the relationship between material structure and fracture mechanisms.

These examples show that selecting a fracture experiment is not a matter of first finding a familiar equation and then preparing a specimen that fits it. A more meaningful approach is to identify the failure process of interest and then choose an experimental geometry that allows that process to be generated, observed, and analyzed.

### How can we determine whether a material has genuinely become more damage tolerant?

Suppose that modifying a polymer network increases the energy release rate measured during a hydrogel fracture experiment. Is this sufficient to conclude that the material has become more damage tolerant? The answer depends on which stage of fracture resistance was measured and which physical mechanisms produced the improvement.

For example, one material may require a large driving force for crack initiation but allow rapid growth once the crack begins to advance. Another may initiate more readily but resist subsequent growth through crack deflection, fibre bridging, or local energy dissipation. Comparing initiation resistance alone may overlook the advantages of the second material during continued crack growth. Conversely, comparing only the resistance after substantial propagation may overlook sensitivity to initial defects.

This is why the R-curve introduced in Section 5 is useful. When fracture resistance evolves with crack extension, a complete resistance curve provides more information than a single fracture toughness value. We can compare not only resistance to initiation but also whether toughening mechanisms progressively develop during growth and whether their contribution eventually reaches a relatively steady state.

For hydrogels and other biomaterials, experimental conditions should also be related to the intended environment of use. Changes in hydration may affect specimen dimensions, network structure, and molecular mobility simultaneously. Loading rate may influence viscoelastic dissipation, while waiting after unloading may affect the recovery of reversible networks. If two materials are compared under different hydration states or loading histories, differences in fracture resistance cannot readily be attributed solely to changes in material structure.

It is also important to distinguish continuous measurements within a single specimen from repeated experiments using independent specimens. A crack-growth curve may contain hundreds of measurement points. These points help us understand changes during one fracture process, but they cannot replace independently prepared specimens or independent biological samples. Establishing whether a material design produces reproducible toughening requires examining variation between independent samples, rather than merely assessing the smoothness of an individual curve.

### Let experimental results guide the next investigation

A valuable fracture experiment generally provides more than a material parameter. It also helps identify the next question worth investigating. If a new material exhibits substantially greater initiation resistance, further observations near the crack tip may reveal which mechanisms inhibit initial growth. If the improvement primarily occurs during propagation, it may be useful to investigate whether a bridging zone develops behind the crack or whether more extensive energy dissipation occurs around the crack tip.

If a material exhibits high fracture resistance in a single test but must withstand repeated deformation during practical use, the next step should consider crack growth under cyclic loading. The ability to dissipate substantial energy during a single tearing event does not necessarily imply long-term resistance to fatigue crack growth. For polymer networks containing reversible connections, it is also important to investigate whether these connections recover during repeated loading and whether their recovery rate matches practical operating conditions.

When reporting fracture experiments, other researchers should be able to understand how the reported values were obtained. In addition to fracture energy or fracture toughness, describe specimen geometry, initial crack, actual crack path, loading conditions, force and displacement definitions, initiation criterion, analysis model, and experimental environment. For materials exhibiting substantial changes in propagation resistance, specify whether the reported result corresponds to initiation, a particular crack extension, or a resistance plateau reached after sufficient growth.

Finally, return to the question that opened this lesson: why can a small cut make a material easier to break? We can now explain this phenomenon through local deformation, system energy, material resistance, and crack-growth stability. Stiffness describes resistance to deformation, strength describes the stress a material can withstand under specified conditions, and fracture resistance concerns the energy or corresponding crack-tip driving force required for an existing crack to advance. These properties are related but cannot replace one another.

The ultimate purpose of understanding fracture experiments is not to memorize more equations. It is to examine a new material or structure and determine where cracks may appear, how they may grow, which mechanisms may resist their growth, and what experiments can provide reliable evidence. In this way, fracture mechanics becomes a research tool for understanding material structure, improving material design, and evaluating practical performance.

## References and further reading

1. [Griffith — The phenomena of rupture and flow in solids (1921)](https://doi.org/10.1098/rsta.1921.0006)

   A foundational paper on the energy-based interpretation of fracture. Read it after Section 3 to explore how existing cracks alter system energy and why the stress required for fracture depends on defect size.

   Historical identity of the crack-energy paper.
2. [Rivlin and Thomas — Rupture of rubber I (1953)](https://imechanica.egr.uh.edu/sites/default/files/1953%20Rupture%20of%20rubber%20characteristic%20energy%20for%20tearing.pdf)

   An important original paper for understanding tearing energy in rubber and soft materials. Read it alongside Section 6, focusing on how different specimen geometries connect crack growth with material deformation energy and on the physical basis of the tearing-energy criterion.

   Original first six pages on tearing energy, geometry and initiation criteria.

   Research reading; no figures or data reused.
3. [Bower — Energy methods in fracture mechanics](https://solidmechanics.org/Text/Chapter9_4/Chapter9_4.php)

   Recommended for readers seeking a deeper understanding of the mathematical derivations. Focus on system potential energy, energy release rate, compliance derivatives, and the relationship between energy release rate and stress intensity factors. Compare these discussions with Sections 3 and 4 and the further-reading subsection.

   Potential energy, compliance derivative and G–K relation.

   Author textbook reference; original calculations and figures here.
4. [NASA — Mode-I fracture toughness with the nDCB test](https://www.nasa.gov/centers-and-facilities/nesc/mode-i-fracture-toughness-of-complex-materials-with-the-ndcb-test/)

   A technical account of practical challenges in fracture testing of complex materials. Pay particular attention to possible differences between intended and actual crack paths and why experimental geometry may need to be adapted to material structure and failure mechanisms.

   Crack-path and propagation-measurement choices for complex materials.

   Official technical account; no images reused.
5. [Macon — J-integral analysis of tapered double-cantilever beams](https://ntrs.nasa.gov/api/citations/20060026038/downloads/20060026038.pdf)

   Recommended for readers moving beyond the ideal double cantilever beam model toward nonlinear elastic fracture analysis. In connection with Sections 4 and 7, examine how beam geometry, root deformation, compliance relationships, and J-integral analysis influence the calculation of fracture parameters.

   Original discussion of beam compliance, root rotation, precracking and nonlinear analysis.

   NASA-hosted technical paper; no figures or data reused.
6. [Sun et al. — Highly stretchable and tough hydrogels (2012)](https://www.nature.com/articles/nature11409)

   An example of hydrogel toughening through polymer network design. Focus on how covalently and ionically crosslinked networks work together and how crack bridging and energy dissipation relate to mechanical performance.

   Primary abstract on covalent-network bridging and ionic-network dissipation.

   Publisher abstract consulted; no figures or data reused.
7. [Creton and Ciccotti — Fracture and adhesion of soft materials: a review (2016)](https://doi.org/10.1088/0034-4885/79/4/046601)

   A comprehensive review of fracture and adhesion in soft materials. Read it after completing this lesson, focusing on the selection of fracture-test geometries and the relationships among material deformation, viscoelastic dissipation, interfacial separation, and apparent fracture energy. It provides a broader research context for readers investigating hydrogels, rubbers, adhesives, and other soft materials.

   Review article for further reading; no figures or data reproduced in this lesson.
