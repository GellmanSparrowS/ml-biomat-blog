# 断裂实验：裂纹为什么向前走

Source: https://ml-biomat.com/tutorials/experimental-methods/m03/
Language: zh-CN

从一个小裂口出发，理解裂纹扩展的物理机制，学习如何观察裂纹、计算能量释放率、判断扩展稳定性，并通过双悬臂梁实验、水凝胶纯剪切实验和Python计算实践，建立选择实验方法与判断断裂结果可信度的能力。

## 1. 为什么材料有了裂口，就更容易破坏？

我们在打开食品包装时，常常会发现一个有趣的现象：直接拉扯包装袋，可能很难将它拉断，但只要在边缘剪开一个小口，就可能轻松地将它撕开。剪开小口并没有改变整张薄膜的材料组成，却可能显著降低使它发生破坏所需要的力。为什么一个很小的缺陷，能够对整个材料的破坏产生如此大的影响？

我们可以通过一个简单的实验来观察这种现象。从同一张薄膜上裁出两条尺寸相同的试样，保留其中一条的完整边缘，在另一条的侧边剪出一个小口。沿相同方向缓慢拉伸两条试样，注意观察它们在哪里发生明显变形、破坏从哪里开始，以及破坏是怎样逐渐发展的。对于许多薄膜材料，带有裂口的试样更容易从裂尖附近开始撕裂。不过，不同材料可能表现出不同的变形和破坏方式，这正是值得通过实验研究的问题。

![完整薄膜与带裂口薄膜在相同夹具位移下的一种可能的变形与裂纹扩展过程。裂口改变载荷传递，使裂尖附近产生局部变形集中，并可能促进裂纹扩展。两种试样所承受的载荷不一定相同。](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/992da87e0e48e3e995133741.svg?v=992da87e0e48)

图 1完整薄膜与带裂口薄膜在相同夹具位移下的一种可能的变形与裂纹扩展过程。裂口改变载荷传递，使裂尖附近产生局部变形集中，并可能促进裂纹扩展。两种试样所承受的载荷不一定相同。

为什么裂纹尖端如此重要？在完整材料中，载荷可以通过连续的材料向周围传递。当材料内部出现裂纹时，原本连续的传力路径被打断，载荷需要绕过裂纹重新分布。裂纹尖端附近的材料因此可能承受比远处更强烈的局部应力和变形。在高分子材料中，这些局部变形可能进一步引起分子链拉伸、网络损伤、空穴形成，或者其他与材料微观结构有关的变化。

这也解释了为什么普通拉伸实验不能完全回答材料是否耐用的问题。一种材料可能具有很高的拉伸强度，却对划伤和裂纹十分敏感；另一种材料虽然不那么坚硬，却能够通过局部变形和能量耗散阻止裂纹继续增长。材料能够承受多大的应力，与材料能够抵抗裂纹扩展的能力，是相互关联但并不相同的性质。

断裂实验关注的正是这种区别。我们不再只观察整个试样何时断开，而是把注意力集中在已有的裂纹上：随着外部载荷增加，裂纹什么时候开始向前移动？开始移动以后，它会持续增长，还是在扩展一小段后停止？如果换成另一种材料，裂纹是否会更难扩展？

为了回答这些问题，我们需要一种能够控制加载方式、观察裂纹位置，并定量分析裂纹扩展的实验。接下来，我们从几何形状简单、裂纹容易观察的双悬臂梁实验入手，逐步建立描述裂纹扩展的物理量，并进一步理解这些物理量如何用于不同类型的材料。

## 2. 怎样设计一个能够观察裂纹扩展的实验？

想象一本书，其中一部分书页被粘在一起，而靠近书口的部分仍然可以自由打开。当我们从两侧缓慢拉开书页时，可以清楚地看到已经分开的区域，以及仍然粘在一起的区域。如果继续拉动，原本粘合的部分可能逐渐分离，两者之间的边界也会随之移动。这与断裂实验中观察裂纹扩展的过程十分相似。

双悬臂梁（Double Cantilever Beam，DCB）实验就是利用类似的几何结构来研究断裂。试样由两根沿界面连接的细长梁组成，其中一端预先留出一段未连接的区域，形成初始裂纹。实验时，通过加载装置向相反方向拉开两根梁的自由端，使裂纹受到张开作用。随着加载逐渐增加，我们可以从试样侧面观察裂纹尖端的位置，判断裂纹是否开始扩展。

在真正让裂纹扩展之前，我们先做一个简单的比较。准备两个材料、宽度、厚度和总长度均相同的双悬臂梁试样，唯一的区别是初始裂纹长度不同。对两个试样施加相同的小载荷，并确保载荷不足以引起裂纹扩展。试着预测一下：哪个试样会被打开得更大？为什么？

![双悬臂梁实验的加载方式与测量量，以及不同初始裂纹长度的试样在相同小载荷下的弹性变形对比。裂纹较长的试样具有更大的开口位移；比较过程中两试样均未发生裂纹扩展。](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/74366517dc4aaf86764b4cf3.svg?v=74366517dc4a)

图 2双悬臂梁实验的加载方式与测量量，以及不同初始裂纹长度的试样在相同小载荷下的弹性变形对比。裂纹较长的试样具有更大的开口位移；比较过程中两试样均未发生裂纹扩展。

观察图2可以发现，初始裂纹较长的试样具有更长的自由弯曲部分，因此在相同载荷下会产生更大的开口位移。这个现象也可以通过一把尺子来理解：将尺子的一端压在桌面上，改变伸出桌面部分的长度，再用相近的力向下按压。伸出的部分越长，尺子通常越容易发生弯曲。双悬臂梁中的两根梁也具有类似的力学行为。

为了将这种直观认识转化为可以测量的物理量，我们需要明确实验中的几个基本定义。用 P 表示施加在每一根梁上的载荷大小，用 δ 表示两个加载点之间距离相对于初始状态的增加量，用 a 表示从加载线到裂纹尖端的距离。此外，试样的宽度记作 B，每根梁的厚度记作 h。这里需要特别注意，P 是单臂载荷的大小，而 δ 是两臂之间的总相对开口位移。

在小变形线弹性条件下，我们可以用开口位移与载荷的比值来描述试样有多容易被打开。这个物理量称为柔度（Compliance），记作 C。柔度越大，意味着在相同载荷下，试样产生的开口位移越大。因此，在其他条件相同的情况下，初始裂纹较长的双悬臂梁具有更大的柔度。

实际开展实验时，我们不仅需要记录实验机测得的载荷，还需要测量试样的开口位移，并通过相机或其他成像设备追踪裂纹尖端。实验机横梁的移动距离不一定完全等于试样的开口位移，因为夹具和机架本身也可能发生变形。将载荷、试样开口和裂纹位置按照时间对应起来，才能知道每一个加载状态下试样究竟发生了什么。

现在，我们已经发现了一个重要的物理联系：裂纹不仅会改变尖端附近的局部变形，还会改变整个试样的力学响应。那么，当裂纹真正向前扩展时，这种力学响应的变化与裂纹扩展所需要的能量之间有什么关系？这正是接下来需要解决的问题。

## 3. 裂纹向前扩展的能量从哪里来？

上一节我们发现，裂纹越长，双悬臂梁就越容易被打开。这说明裂纹长度不仅影响尖端附近的局部变形，还会改变整个试样的力学响应。现在，我们进一步思考：当裂纹真正向前扩展时，试样内部发生了怎样的能量变化？为什么有些裂纹能够持续增长，而有些裂纹即使受到载荷也保持静止？

先考虑一个裂纹尚未扩展的双悬臂梁。缓慢拉开两根梁时，我们需要施加一定的力，使它们发生弯曲。在这个过程中，外部加载装置对试样做功，向试样输入机械能。其中一部分能量可以储存在变形的材料内部，就像被拉伸的弹簧具有恢复原状的能力一样。当外力减小时，这部分能量可以通过材料的回弹重新释放出来，我们称之为弹性储能。

怎样知道外部输入了多少机械能？在实验中，我们可以记录载荷与开口位移的关系。力–位移曲线下的面积表示加载过程中输入的机械功。对于理想弹性材料，加载与卸载沿着相同的曲线进行，输入的机械功可以完全回收。然而，许多高分子材料即使在卸载后能够恢复原来的形状，也可能已经通过内部摩擦、分子运动等过程消耗了一部分能量。因此，形状恢复与能量恢复是两个不同的概念，需要结合加载和卸载曲线进行判断。

接下来，想象我们将双悬臂梁拉开一定距离，然后固定两个加载点的位置，使开口不再增加。如果裂纹在这一条件下向前移动一小段，原本连接的部分就会分离，两根梁可以自由弯曲的长度随之增加。由于试样变得更容易弯曲，维持原有开口所需要的载荷会减小。对于理想弹性梁，此时试样内部储存的弹性能也会减少。

这些减少的弹性能去了哪里？在裂纹扩展过程中，材料需要形成新的裂纹表面，裂尖附近还可能发生分子链断裂、网络损伤、纤维桥联和其他耗散过程。试样释放出来的机械能可以为这些过程提供能量。因此，裂纹扩展并不只是几何形状发生了变化，它同时伴随着能量的释放与消耗。

如果我们改变加载方式，不再固定开口，而是保持载荷不变，情况就有所不同。裂纹增长使试样变软，在相同载荷下，两根梁会进一步打开。由于加载点仍然发生位移，外部加载装置会继续对试样做功。这时，裂纹扩展所能获得的机械能不仅与试样原有的储能有关，还与外部输入的机械功有关。为了统一描述不同加载条件下的能量变化，我们需要考虑整个系统的势能。

![裂纹扩展过程中的能量来源。A：外力做功使理想弹性试样储存能量。B：假设裂纹向前扩展一小段，固定开口时载荷减小、弹性储能减少；保持载荷时开口增大、外力继续做功。C：裂纹前缘扫过的新增投影面积，用于定义单位裂纹面积对应的能量释放率。B中的状态比较不代表裂纹一定会自行扩展。](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/1cd4bd3abaa21d98e3f6274f.svg?v=1cd4bd3abaa2)

图2补充图裂纹扩展过程中的能量来源。A：外力做功使理想弹性试样储存能量。B：假设裂纹向前扩展一小段，固定开口时载荷减小、弹性储能减少；保持载荷时开口增大、外力继续做功。C：裂纹前缘扫过的新增投影面积，用于定义单位裂纹面积对应的能量释放率。B中的状态比较不代表裂纹一定会自行扩展。

现在还需要解决一个问题：如果两个试样的宽度不同，即使裂纹向前移动相同的距离，它们形成的新裂纹面积也不相同。直接比较释放的总能量并不合适。我们可以将裂纹扩展所对应的势能减少量除以新增的投影裂纹面积，从而得到单位裂纹面积所对应的可用机械能。当考察的裂纹增量趋近于零时，这个物理量称为能量释放率（Energy Release Rate），通常记作 G。

能量释放率的单位是 J/m²。这里的“率”表示能量随裂纹面积的变化率，而不是单位时间内释放多少能量。对于具有直裂纹前缘的双悬臂梁，新增投影裂纹面积等于试样宽度与裂纹增长距离的乘积。虽然裂纹扩展会形成两个新的自由表面，但我们采用的是单个投影裂纹平面的面积，材料断裂阻力的定义也必须与这一面积约定保持一致。

有了描述裂纹扩展驱动力的 G，我们还需要一个描述材料抵抗裂纹扩展能力的物理量，称为裂纹扩展阻力，记作 R。在简单的准静态断裂模型中，如果能够提供的机械能不足以克服材料的断裂阻力，裂纹就不会按照该模型自发扩展；当驱动力达到阻力时，裂纹便满足扩展的能量条件。对于采用恒定断裂阻力的理想模型，可以用临界能量释放率 G_{c} 表示这一阻力。真实材料的阻力则可能随着裂纹增长、加载速度和环境条件而改变。

$$
G=-\frac{\partial\Pi}{\partial A_c}=-\frac{1}{B}\frac{\partial\Pi}{\partial a},\qquad G\geq G_c
$$

| 符号 | 含义与单位 |
| --- | --- |
| ![Formula](https://ml-biomat.com/static/agent-math/86e66d54c5de5fb86d1da06d.svg) | 能量释放率，J/m²。 |
| ![Formula](https://ml-biomat.com/static/agent-math/51db0c676e18e6a142517806.svg) | 给定加载控制下的系统势能，J，含储能与外力功。 |
| ![Formula](https://ml-biomat.com/static/agent-math/0e856b4c890d783d82136df7.svg) | 单个投影裂纹平面面积，m²。 |
| ![Formula](https://ml-biomat.com/static/agent-math/7533ad047439b7d799dd7afe.svg) | 直裂纹前缘的出平面宽度，m。 |
| ![Formula](https://ml-biomat.com/static/agent-math/349015631ec44ef653936c85.svg) | 单个前缘的裂纹长度，m。 |
| ![Formula](https://ml-biomat.com/static/agent-math/cb6f84da03b8ec08dfd05485.svg) | 规定条件下的裂纹扩展阻力，J/m²。 |

能量释放率表示在给定加载条件下，系统势能随投影裂纹面积增加而减少的速率。对于具有恒定断裂阻力的准静态模型，G≥G_{c} 表示满足裂纹扩展的能量条件；当阻力随裂纹扩展而变化时，应比较当前的 G 与 R。面积与阻力采用一致的定义，不重复计算两个新生自由表面的面积。

至此，我们可以从能量的角度重新理解第一节观察到的薄膜撕裂现象。裂纹是否扩展，既取决于试样和加载条件能够提供多少能量，也取决于材料抵抗裂纹扩展需要消耗多少能量。这两个方面共同决定了裂纹的行为。不过，实验机通常只能直接记录力和位移，相机只能观察裂纹的位置。那么，我们怎样利用这些能够测量的物理量，计算裂纹扩展的能量释放率？下一节将利用前面认识的柔度建立这一联系。

## 4. 怎样从实验数据计算能量释放率？

上一节我们认识了能量释放率 G，它描述裂纹每增加单位面积时，系统能够提供多少机械能。但在实际实验中，实验机并不会直接告诉我们 G 是多少。我们能够测量的是载荷、位移、试样尺寸和裂纹长度。因此，这一节需要解决的问题是：怎样在这些可以直接测量的物理量与能量释放率之间建立联系？

先回顾能量释放率的定义。假设一个宽度为20 mm的试样，其裂纹向前扩展了1 mm，那么新增的投影裂纹面积就是20 mm²。如果系统势能在这一过程中减少了0.006 J，将减少的能量除以新增面积，就可以得到300 J/m²。由于这里考虑的是一段有限的裂纹增长距离，这个结果表示该区间内的平均能量释放率。只有当裂纹增长距离趋近于零时，才能得到某一裂纹长度处的局部能量释放率。这里的势能变化是在给定加载控制条件下考察裂纹增长得到的，而不是任意两个加载状态之间的势能差。

这个计算并不复杂，真正的困难在于怎样知道裂纹扩展前后系统的势能变化。为了回答这个问题，我们可以利用第二节认识的柔度。还记得两个初始裂纹长度不同的双悬臂梁吗？在相同的小载荷下，裂纹较长的试样具有更大的开口位移。这个容易观察到的现象，实际上为测量裂纹扩展所对应的能量变化提供了一条重要途径。

首先，我们需要建立裂纹长度与柔度之间的关系，这个过程称为柔度标定。可以准备一系列具有不同已知裂纹长度的试样，也可以在条件允许时，对同一个试样在不同裂纹长度下分别进行测量。每次施加不足以引起裂纹扩展的小载荷，记录载荷与开口位移之间的关系。在近似线弹性的范围内，开口位移与载荷之比就是试样的柔度。

将不同裂纹长度下测得的柔度绘制在同一张图中，我们就能得到一条描述试样如何随裂纹增长而变软的曲线。这里值得关注的不仅是某个裂纹长度对应的柔度，还包括曲线在这一位置的斜率。斜率越大，意味着裂纹向前移动相同的微小距离时，试样柔度增加得越多。接下来我们会看到，这个斜率正是计算能量释放率所需要的关键物理量。

![从双悬臂梁实验测量到能量释放率计算的过程。在不同的固定裂纹长度下测量载荷与开口，建立柔度标定曲线；结合曲线在当前裂纹长度处的斜率与同步测得的载荷，计算对应的能量释放率。图中曲线与数据均为教学模型构造结果。](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/7635b7459fe6ce7cacfd23b9.svg?v=7635b7459fe6)

图 3从双悬臂梁实验测量到能量释放率计算的过程。在不同的固定裂纹长度下测量载荷与开口，建立柔度标定曲线；结合曲线在当前裂纹长度处的斜率与同步测得的载荷，计算对应的能量释放率。图中曲线与数据均为教学模型构造结果。

为什么柔度曲线的斜率能够反映能量变化？先考虑保持载荷不变的情况。对于线弹性双悬臂梁，试样内部的弹性储能为载荷与开口位移乘积的一半。而在恒载荷条件下，外力势能可以写成载荷与开口位移乘积的负值。因此，将弹性储能与外力势能相加，系统势能就等于载荷与开口位移乘积的一半再取负值。

由于开口位移等于载荷乘以柔度，系统势能也可以写成 −P²C/2。现在假设裂纹向前移动一小段，而载荷保持不变。裂纹增长使柔度增加，系统势能随之降低。势能减少多少，取决于当前载荷的大小，以及柔度随裂纹长度增加的速度。按照上一节的定义，对系统势能关于裂纹长度求导，取其负值，再除以试样宽度，就得到了下面的能量释放率表达式。

$$
C(a)=\frac{\delta}{P},\qquad G=\frac{P^2}{2B}\frac{dC}{da}
$$

| 符号 | 含义与单位 |
| --- | --- |
| ![Formula](https://ml-biomat.com/static/agent-math/c0c348883f19c18a48444415.svg) | 试样开口柔度，mm/N。 |
| ![Formula](https://ml-biomat.com/static/agent-math/349015631ec44ef653936c85.svg) | 裂纹长度，mm。 |
| ![Formula](https://ml-biomat.com/static/agent-math/e5b7c4267da3b3fe02d6ae1a.svg) | 加载点相对开口，mm。 |
| ![Formula](https://ml-biomat.com/static/agent-math/1aaddf0d4be4d873ff6c0600.svg) | 每一侧载荷的大小，N。 |
| ![Formula](https://ml-biomat.com/static/agent-math/86e66d54c5de5fb86d1da06d.svg) | 能量释放率，N/mm；乘1000转为J/m²。 |
| ![Formula](https://ml-biomat.com/static/agent-math/7533ad047439b7d799dd7afe.svg) | 裂纹前缘宽度，mm。 |

在线弹性条件下，柔度描述试样开口对载荷的响应，其对裂纹长度的导数反映裂纹增长引起的柔度变化。利用当前载荷和裂纹前缘宽度即可计算能量释放率。采用N和mm作为基本单位时，所得G的单位为N/mm，乘以1000可转换为J/m²。

如果改为保持开口不变，外部加载装置在裂纹增长过程中不再做功，此时系统势能的变化就是试样弹性储能的变化。将储能写成 δ²/(2C)，在固定开口条件下对裂纹长度求导，取其负值并除以试样宽度，再利用 P=δ/C，同样可以得到上述能量释放率表达式。这意味着，对于同一个线弹性平衡状态，我们可以使用当前载荷与柔度导数计算 G，而不需要为两种加载方式分别记忆不同的公式。不过，裂纹进一步增长以后，两种加载方式下的载荷和开口会沿着不同的路径变化。

对于几何形状规则的双悬臂梁，我们还可以利用梁弯曲理论直接建立柔度与裂纹长度之间的关系。细长梁的自由弯曲部分越长，越容易发生变形。在理想梁模型中，柔度与裂纹长度的三次方成正比，与每根梁厚度的三次方成反比。这意味着裂纹长度和梁厚度的变化都会显著影响试样的力学响应。将这一柔度关系代入前面的能量释放率表达式，就可以得到理想双悬臂梁的计算公式。

$$
C=\frac{8a^3}{EBh^3},\qquad G=\frac{12P^2a^2}{EB^2h^3}=\frac{3P\delta}{2Ba}
$$

| 符号 | 含义与单位 |
| --- | --- |
| ![Formula](https://ml-biomat.com/static/agent-math/c0c348883f19c18a48444415.svg) | 理想双悬臂梁柔度，mm/N。 |
| ![Formula](https://ml-biomat.com/static/agent-math/349015631ec44ef653936c85.svg) | 加载线至裂尖距离，mm。 |
| ![Formula](https://ml-biomat.com/static/agent-math/2f88d982a5fd3728e7074ecd.svg) | 梁材料杨氏模量，N/mm²=MPa。 |
| ![Formula](https://ml-biomat.com/static/agent-math/7533ad047439b7d799dd7afe.svg) | 出平面宽度，mm。 |
| ![Formula](https://ml-biomat.com/static/agent-math/994427fe929fdf538d7c1be7.svg) | 每一臂的厚度，mm。 |
| ![Formula](https://ml-biomat.com/static/agent-math/86e66d54c5de5fb86d1da06d.svg) | 能量释放率，N/mm。 |
| ![Formula](https://ml-biomat.com/static/agent-math/1aaddf0d4be4d873ff6c0600.svg) | 每臂载荷大小，N。 |
| ![Formula](https://ml-biomat.com/static/agent-math/e5b7c4267da3b3fe02d6ae1a.svg) | 试样加载点间相对开口，mm。 |

适用于对称、等截面、细长的线弹性双悬臂梁，采用小挠度弯曲近似，忽略根部转动和剪切变形。P为单臂载荷大小，δ为试样两加载点的相对开口增量，h为每根梁的厚度。不得直接以包含系统变形的横梁位移替代试样开口。

现在通过一个完整的计算例子，看看怎样使用这些公式。假设双悬臂梁的材料杨氏模量为70 GPa，试样宽度为20 mm，每根梁的厚度为2 mm，初始裂纹长度为30 mm。利用理想梁的柔度公式，可以得到约0.019 mm/N的初始柔度。这意味着在裂纹尚未增长的线弹性范围内，每增加1 N的载荷，试样开口约增加0.019 mm。

如果进一步规定界面的断裂阻力为300 J/m²，就可以利用能量释放率公式反过来计算起裂所需要的载荷。计算时需要保持单位一致：70 GPa等于70000 N/mm²，而300 J/m²等于0.3 N/mm。代入公式得到的临界载荷约为79 N，再利用柔度与载荷的关系，可以得到约1.5 mm的相对开口位移。这两个数值描述了模型预测的起裂状态。

在这个例子中，我们预先知道材料的断裂阻力，因此可以预测起裂载荷。但在实际研究中，我们往往需要解决相反的问题：通过实验观察裂纹开始扩展的时刻，记录对应的载荷和裂纹长度，再利用已经建立的柔度关系计算此时的 G，从而估计材料在该实验条件下的起裂阻力。理解这两个方向之间的区别，比记住算例中的具体数值更加重要。

还需要注意，真实实验并不总是完全符合理想梁模型。实验机横梁的位移可能包含夹具和机架的变形，而不是试样本身的开口；梁根部也可能发生转动，较短或较厚的梁还可能出现不可忽略的剪切变形。因此，在实际分析中，应根据试样几何和测量条件选择适当的柔度标定或修正方法。如果材料已经发生显著的非线性变形、塑性或损伤，也不能未经验证就继续使用这里的线弹性公式。后面的计算实践将进一步讨论如何识别和处理这些问题。

通过柔度标定和能量分析，我们现在已经能够根据实验记录判断裂纹是否达到了扩展所需要的能量条件。不过，这仍然只回答了裂纹什么时候能够开始增长。达到起裂条件以后，如果我们停止增加载荷，裂纹还会继续向前移动吗？如果保持开口不变，结果又会怎样？下一节将进一步研究加载方式如何影响裂纹扩展的稳定性。

## 5. 起裂以后，裂纹为什么有时继续增长，有时却会停下来？

假设我们正在进行双悬臂梁断裂实验，缓慢增加两根梁之间的开口，同时记录载荷和裂纹长度。在实验开始时，裂纹保持静止，载荷随着开口增加而逐渐上升。然而，当裂纹开始扩展以后，我们可能观察到一个看似反常的现象：虽然实验机仍然在拉开试样，测得的载荷却开始下降。此时，试样究竟是在逐渐停止破坏，还是仍然发生着断裂？

回顾第二节中的实验对比，裂纹越长，双悬臂梁就越容易被打开。因此，当裂纹持续增长时，试样的柔度也在不断增加。即使开口仍然增大，维持这一变形所需要的载荷也可能减小。将载荷曲线与同步测得的裂纹长度曲线放在一起，我们就能发现，载荷下降与裂纹继续增长完全可以同时发生。仅仅观察最大载荷，并不能告诉我们整个断裂过程发生了什么。

现在让我们回到裂纹刚刚达到起裂条件的那一刻。此时，能量释放率恰好达到材料的断裂阻力。如果保持这一瞬间的开口不变，裂纹还会继续增长吗？如果保持载荷不变，结果又会怎样？下面暂时假设材料的断裂阻力保持不变。请先根据前面学到的知识作出预测，再通过交互观察两种加载方式的区别。这里改变的是假定的裂纹长度，而不是模拟裂纹在真实时间内的运动。

## 同一起裂点，裂纹接下来会怎样？

**保持载荷**

[Figure: 保持载荷](https://ml-biomat.com/tutorials/experimental-methods/m03/#M03-force-beam)

**固定开口**

[Figure: 固定开口](https://ml-biomat.com/tutorials/experimental-methods/m03/#M03-fixed-beam)

**比较驱动力与断裂阻力**

[Figure: 能量释放率 G/R](https://ml-biomat.com/tutorials/experimental-methods/m03/#M03-plot)

改变裂纹长度，检验你的判断

查看计算详情

E = 70 GPa · B = 20 mm · h = 2 mm · a₀ = 30 mm
断裂阻力 R = 300 J/m²

|  | 保持载荷 | 固定开口 |
| --- | --- | --- |
| 当前载荷 P / N |  |  |
| 当前开口 δ / mm |  |  |
| 能量释放率 G / (J/m²) |  |  |
| G/R |  |  |

进阶探索：自由参数扫描

改变裂纹长度、载荷或开口，观察它们如何影响裂纹扩展的驱动力。这里不再要求试样处于共同起裂状态。 每次调整对应一个假定的平衡状态，而不是同一试样的连续断裂过程。

[Figure: 能量释放率 G/R](https://ml-biomat.com/tutorials/experimental-methods/m03/#M03-scan-plot)

**模型适用范围** 本模型采用理想线弹性梁的小挠度近似，以单臂端部挠度与自由梁长之比进行初步筛查。该比值不超过5%并不意味着所有模型假设均已满足。

**试着判断：裂纹真的会这样增长吗？**

保持载荷为60 N，分别观察裂纹长度为30 mm和40 mm时的状态。哪些状态满足裂纹扩展的能量条件？ 能否将这两个状态直接视为同一试样的连续裂纹扩展记录？为什么？

查看答案与解释

较短裂纹的驱动力低于阻力，较长裂纹的驱动力高于阻力。虽然改变裂纹长度可以使模型达到扩展条件，但初始状态尚不足以驱动裂纹自行增长。因此，这两个状态不能直接构成同一次自发裂纹扩展的实验记录。

刚才的交互展示了两种不同的变化趋势。为什么同一个起裂状态会产生如此不同的结果？我们可以利用前面建立的柔度与能量释放率之间的关系来解释。

先考虑保持载荷不变的情况。裂纹向前移动以后，试样变得更加柔软，在相同载荷下产生更大的开口。外部加载装置因此继续对试样做功。根据上一节得到的理想双悬臂梁公式，在载荷不变时，能量释放率 G 与裂纹长度的平方成正比。如果材料的断裂阻力保持不变，那么裂纹向前移动一小段之后，驱动力反而会变得更大，从而促进进一步扩展。

再考虑保持开口不变的情况。裂纹增长同样会使试样变软，但由于两个加载点之间的距离不再增加，维持这一开口所需要的载荷会下降。结合柔度与能量释放率的关系可以发现，在理想双悬臂梁模型中，固定开口时的 G 与裂纹长度的四次方成反比。如果材料阻力保持不变，裂纹稍微向前移动，驱动力便会低于阻力，因而具有重新停止的趋势。

这里需要区分保持开口与继续增加开口。保持开口意味着不再通过加载点的移动输入机械功；继续增加开口则意味着实验机仍然在向试样输入能量。因此，即使裂纹在固定开口条件下具有停止增长的趋势，我们仍然可以通过缓慢增加开口，使驱动力重新达到断裂阻力，从而维持裂纹的稳定扩展。这正是本节开头所讨论的实验现象：开口不断增加，载荷逐渐下降，而裂纹仍然向前移动。

现在我们可以区分两个容易混淆的问题。判断裂纹当前是否满足扩展的能量条件，需要比较能量释放率 G 与断裂阻力 R 的大小；判断扩展是否稳定，则需要从两者相等的临界状态出发，考察裂纹发生微小增长以后，驱动力与阻力之间的关系如何变化。如果驱动力超过阻力的程度随着裂纹增长而增大，裂纹具有继续扩展的趋势；如果微小增长使驱动力低于阻力，裂纹则具有停止扩展的趋势。

前面的讨论暂时假设材料的断裂阻力保持不变，但真实材料不一定如此。例如，在纤维增强材料中，裂纹向前扩展时，裂纹后方可能逐渐形成更多仍然连接着两侧材料的纤维。这些纤维会阻碍裂纹继续张开，使后续扩展需要更大的驱动力。某些高分子材料也会随着裂纹增长逐渐形成更大的耗散区域。我们可以用断裂阻力随裂纹扩展量变化的曲线来描述这些现象，这种曲线通常称为 R 曲线。

当材料阻力发生变化时，即使能量释放率随着裂纹长度增加，也不能直接判断裂纹一定会失稳。关键在于驱动力与阻力谁增长得更快。在准静态条件下，从 G 与 R 相等的状态出发，如果 G 随裂纹增长的局部斜率大于 R 的斜率，扩展倾向于失稳；如果 G 的斜率小于 R 的斜率，扩展倾向于稳定。当两者斜率相等时，仅凭这一阶比较还不足以判断稳定性。

![裂纹扩展的稳定性取决于加载条件与材料阻力。A：继续增加开口时，载荷下降可以与裂纹持续增长同时发生。B：从相同起裂状态出发，保持载荷与固定开口产生不同的驱动力变化趋势。C：临界状态附近驱动力与阻力的相对斜率决定局部扩展的稳定性。曲线为理想模型计算或定性机制示意。](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/2bcf514b5e17905379bfa4cb.svg?v=2bcf514b5e17)

图 4裂纹扩展的稳定性取决于加载条件与材料阻力。A：继续增加开口时，载荷下降可以与裂纹持续增长同时发生。B：从相同起裂状态出发，保持载荷与固定开口产生不同的驱动力变化趋势。C：临界状态附近驱动力与阻力的相对斜率决定局部扩展的稳定性。曲线为理想模型计算或定性机制示意。

通过这些比较，我们可以发现，裂纹扩展的稳定性并不是材料自身的一个固定属性，而是材料阻力、试样几何和加载条件共同作用的结果。真实实验机还具有有限的刚度和控制响应，裂纹快速增长时也可能出现惯性效应。因此，理想恒载荷与恒开口模型能够帮助我们理解基本规律，但不能直接预测所有实际断裂过程。

在报告实验结果时，还应该明确测得的是起裂阻力、某一裂纹扩展量下的阻力，还是充分扩展后形成的稳定阻力平台。如果材料存在明显的 R 曲线行为，仅报告一个断裂韧性数值可能会遗漏重要信息。对于不同尺寸的试样，也需要检查裂尖耗散区或纤维桥联区是否受到试样边界的限制。

## 深入阅读：为什么裂纹越长，材料能够承受的应力可能越低？

在前面的双悬臂梁实验中，我们通过能量释放率研究裂纹扩展。对于满足线弹性断裂力学条件的材料，还可以从裂纹尖端附近的应力场出发描述同一个问题。应力强度因子（Stress Intensity Factor）就是用于描述裂尖应力场强度的物理量。对于张开型裂纹，这一物理量称为模式 I 应力强度因子，记作 K_{I}。

应力强度因子不仅与外部施加的应力有关，也与裂纹长度和试样几何有关。在适用的线弹性条件下，应力强度因子与能量释放率之间存在明确的换算关系。因此，裂尖应力场分析和能量分析并不是两套彼此独立的断裂理论，而是描述同一裂纹扩展问题的两种方式。

$$
K_I=Y\sigma\sqrt{\pi a},\qquad G=\frac{K_I^2}{E^{\prime}},\qquad E^{\prime}=\begin{cases}E&\text{plane stress}\\ E/(1-\nu^2)&\text{plane strain}\end{cases}
$$

| 符号 | 含义与单位 |
| --- | --- |
| ![Formula](https://ml-biomat.com/static/agent-math/cd6693efed951c5ba12757b7.svg) | 模式I应力强度因子，Pa·√m。 |
| ![Formula](https://ml-biomat.com/static/agent-math/ab4817775494786b06f0b9ce.svg) | 与裂纹和试样几何匹配的无量纲修正系数。 |
| ![Formula](https://ml-biomat.com/static/agent-math/ca41d625ee47e9b98c95d9a8.svg) | 远场拉应力，Pa。 |
| ![Formula](https://ml-biomat.com/static/agent-math/349015631ec44ef653936c85.svg) | 本例中央裂纹半长，m。 |
| ![Formula](https://ml-biomat.com/static/agent-math/8662109ab709179527b5d176.svg) | 圆周率。 |
| ![Formula](https://ml-biomat.com/static/agent-math/86e66d54c5de5fb86d1da06d.svg) | 能量释放率，J/m²。 |
| ![Formula](https://ml-biomat.com/static/agent-math/aafc579e21c51bd7eea76db7.svg) | 平面状态对应的有效弹性模量，Pa。 |
| ![Formula](https://ml-biomat.com/static/agent-math/2f88d982a5fd3728e7074ecd.svg) | 杨氏模量，Pa。 |
| ![Formula](https://ml-biomat.com/static/agent-math/5064898bae7c73820eaab47c.svg) | 泊松比，无量纲。 |

适用于各向同性线弹性材料的模式I断裂分析，要求裂尖非线性区域相对于相关几何尺寸足够小。几何修正系数Y必须与实际试样及加载方式匹配。对于宽大薄板中央裂纹，a为裂纹半长，理想情况下Y取1。平面应力与平面应变采用不同的有效弹性模量。

考虑一块足够宽的薄板，其中存在一条中央裂纹，裂纹方向垂直于远场拉伸方向。假设材料的杨氏模量为3 GPa，临界能量释放率为500 J/m²，并采用平面应力条件。当中央裂纹的半长为1 mm时，计算得到的临界远场应力约为22 MPa；当裂纹半长增加到4 mm时，临界应力下降到约11 MPa。

![在线弹性、宽大薄板及恒定断裂阻力的理想条件下，中央裂纹越长，发生起裂所需要的远场拉应力越低。](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/acc18d72649931c54aa0e50c.svg?v=acc18d726499)

图4补充图在线弹性、宽大薄板及恒定断裂阻力的理想条件下，中央裂纹越长，发生起裂所需要的远场拉应力越低。

这个例子最值得关注的不是两个具体应力数值，而是它们之间的关系：在上述理想条件下，当裂纹长度变为原来的四倍时，临界应力降为原来的一半。这说明，即使材料的断裂阻力没有改变，已有缺陷的尺寸也可能显著影响结构能够承受的载荷。这里的裂纹长度 a 指中央裂纹的半长，而不是整条裂纹的长度。对于其他试样几何或平面应变条件，需要使用相应的几何修正和弹性换算关系。

上述应力强度因子方法依赖于线弹性断裂力学的适用条件。如果材料像水凝胶一样能够发生很大的变形，裂尖附近的非线性区域可能已经不能视为一个很小的局部区域。此时，我们需要重新考虑实验几何与分析方法，但裂纹扩展需要能量这一基本思想仍然成立。下一节将介绍如何利用这一思想测量柔软水凝胶的断裂能。

## 6. 柔软水凝胶的断裂能是怎样测出来的？

假设我们制备了两种水凝胶，它们都能够被拉伸到原来长度的数倍，而且在普通拉伸实验中表现出相近的力学性能。那么，当材料表面出现一个小裂口时，它们抵抗裂纹扩展的能力也会相近吗？对于水凝胶敷料、柔性传感器和人工软组织等材料，这个问题尤其重要。实际使用中的材料很难始终保持完整，已有缺陷能否继续扩展，往往直接影响材料的使用寿命。

前面介绍的双悬臂梁实验利用梁的弹性弯曲建立了载荷、裂纹长度与能量释放率之间的关系。但是，柔软水凝胶能够发生很大的变形，裂尖附近的材料也可能经历复杂的非线性变形。因此，我们不能直接套用前面的小挠度梁模型。不过，裂纹向前扩展需要能量这一基本思想并没有改变。我们需要寻找一种更适合大变形材料的实验几何，使裂纹扩展所对应的能量变化能够通过实验测量得到。

一种常用的方法是纯剪切断裂实验（Pure-shear fracture test）。首先，从同一批水凝胶中制备两组宽而短的条带试样，使试样的宽度明显大于上下夹具之间的初始距离。两组试样具有相同的初始几何尺寸，其中一组保持完整，另一组从侧边引入初始裂纹。实验时，上下夹具沿试样高度方向拉伸材料，裂纹则大致沿宽度方向扩展。

为什么需要两组试样，而不是直接拉伸一个带裂纹的试样，记录它断开时的载荷？因为我们实际上需要获得两类不同的信息：第一，裂纹在材料被拉伸到什么程度时开始扩展；第二，材料被拉伸到这一程度时，单位体积内储存了多少可以用于裂纹扩展的弹性能。带裂纹试样主要帮助我们回答第一个问题，无缺口试样则帮助我们回答第二个问题。

先观察带裂纹的试样。随着上下夹具逐渐分开，水凝胶发生拉伸变形，裂口也会逐渐张开。但裂口张开并不意味着裂纹已经向前扩展。我们需要观察裂纹尖端的位置，找到裂纹真正开始增长的时刻，并记录此时的夹具间距。将当前夹具间距除以初始夹持高度，就得到伸长比 λ；裂纹开始增长时对应的伸长比记作 λc，称为临界伸长比。

接下来，拉伸同一批材料制备的无缺口试样。由于试样没有预先引入裂纹，我们可以通过载荷和变形记录研究材料本身的拉伸响应。将测得的载荷除以试样在未变形状态下的横截面积，得到名义应力 S。把名义应力与伸长比绘制在一起，就能够得到一条描述材料拉伸行为的曲线。

现在将两组实验联系起来：从带裂纹试样中找到临界伸长比，再回到无缺口试样的应力–伸长比曲线，找到相同的伸长比位置。曲线从未变形状态到这一位置之间的积分面积，表示单位原始体积所对应的加载功。对于理想弹性材料，这部分机械功全部转化为弹性储能，因此可以用来计算裂纹扩展时能够释放的能量。

![纯剪切断裂实验中的两组互补测量。有裂纹试样用于确定裂纹开始扩展时的临界伸长比，无缺口试样用于测量对应的加载功密度。对于图中采用的理想弹性模型，加载功密度等于弹性储能密度。试样变形为机制示意，曲线为教学模型计算结果。](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/2ea667d96d6bd5d4a96ebb89.svg?v=2ea667d96d6b)

图 5纯剪切断裂实验中的两组互补测量。有裂纹试样用于确定裂纹开始扩展时的临界伸长比，无缺口试样用于测量对应的加载功密度。对于图中采用的理想弹性模型，加载功密度等于弹性储能密度。试样变形为机制示意，曲线为教学模型计算结果。

这里还有一个值得思考的问题。前面定义的能量释放率采用单位裂纹面积对应的能量，单位是 J/m²；而刚才通过拉伸曲线获得的储能密度采用单位原始体积对应的能量，单位是 J/m³。我们怎样将这两个物理量联系起来？为什么纯剪切实验最终只需要将储能密度乘以试样的初始夹持高度？

想象一个已经被拉伸的宽条带。远离裂纹尖端的完整区域仍然受到上下夹具的拉伸，而裂纹后方已经分开的材料可以发生一定程度的回缩和卸载。当裂纹向前移动一小段时，原本处于受拉状态的一部分材料转变为裂纹后方的卸载区域。对于足够宽、满足理想纯剪切条件的试样，裂纹每前进一小段所释放的弹性能，可以等效为一条材料带中原有的弹性储能。

![理想纯剪切条件下裂纹扩展的能量释放机制。裂纹前进使后方材料卸载，其能量变化可用原始构形中的等效材料带表示。材料带的原始体积除以新增投影裂纹面积得到初始夹持高度 H₀，从而建立储能密度与能量释放率之间的联系。](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/137f138127a8dea725adb231.svg?v=137f138127a8)

图5补充图理想纯剪切条件下裂纹扩展的能量释放机制。裂纹前进使后方材料卸载，其能量变化可用原始构形中的等效材料带表示。材料带的原始体积除以新增投影裂纹面积得到初始夹持高度 H₀，从而建立储能密度与能量释放率之间的联系。

为了计算这部分能量，我们回到试样未变形时的几何状态。设初始夹持高度为 H₀，原始厚度为 t₀，裂纹在原始构形中的增长距离为 Δa。那么，等效卸载材料带的原始体积为 H₀t₀Δa，而新增的投影裂纹面积为 t₀Δa。将材料带释放的弹性能除以新增裂纹面积，厚度与裂纹增量便会相互抵消，最终只剩下初始夹持高度与储能密度的乘积。

这就是纯剪切断裂实验中初始高度出现的物理原因。它不是为了使公式的单位正确而人为加入的长度，而是来自裂纹扩展过程中释放能量的材料区域。对于理想弹性材料，我们可以通过下面的关系计算裂纹开始扩展时的能量释放率，并将其作为相应实验条件下的起裂阻力。

$$
W(\lambda_c)=\int_1^{\lambda_c}S(\lambda)\,d\lambda,\qquad G_c=H_0W(\lambda_c)
$$

| 符号 | 含义与单位 |
| --- | --- |
| ![Formula](https://ml-biomat.com/static/agent-math/b6053f2ba2b57f6638d0be7f.svg) | 无缺口弹性条带单位原始体积储能，J/m³=Pa。 |
| ![Formula](https://ml-biomat.com/static/agent-math/98a445be63a324ba80515c96.svg) | 当前夹持高度/原始高度，无量纲。 |
| ![Formula](https://ml-biomat.com/static/agent-math/c67cedfd9e1a287c0f930fba.svg) | 对应缺口试样起裂的伸长比，无量纲。 |
| ![Formula](https://ml-biomat.com/static/agent-math/4d93e1f4798eafa4154488df.svg) | 以原始截面积定义的名义拉应力，Pa。 |
| ![Formula](https://ml-biomat.com/static/agent-math/cb6f84da03b8ec08dfd05485.svg) | 纯剪切几何中的起裂能量，J/m²。 |
| ![Formula](https://ml-biomat.com/static/agent-math/f510273c694c65128635cc0b.svg) | 初始夹持高度，m。 |

适用于满足纯剪切几何条件的理想弹性条带。名义应力以原始横截面积定义，伸长比为当前夹持高度与初始夹持高度之比，积分所得储能密度以单位原始体积计。H₀及投影裂纹面积均采用原始构形定义。对于具有明显耗散的材料，加载功不能未经分析直接等同于可释放弹性储能。

需要注意，纯剪切是这种实验几何的传统名称，并不是指上下两层材料沿水平方向相互滑动。试样实际上沿高度方向被拉伸。在足够宽的条带内部，远离侧边和裂尖的完整区域沿宽度方向的变形近似受到限制；对于近似不可压缩的水凝胶，材料厚度则会随着拉伸而减小。正是这种特定的变形状态和试样几何，使前面的能量关系成立。

因此，并不是所有带缺口的拉伸试样都可以直接使用这一公式。初始裂纹需要足够长，使能量释放率对裂纹长度近似不敏感；同时，剩余的完整区域也应足够宽，避免裂纹尖端受到另一侧边界的显著影响。实际实验中，可以通过改变初始裂纹长度和试样尺寸，检查测得的断裂能是否在一定几何范围内趋于一致，而不是仅凭试样外观判断纯剪切条件是否成立。

现在通过一个理想弹性模型理解具体的计算过程。假设水凝胶可以用不可压缩的 Neo-Hookean 模型描述，剪切模量 μ 为10 kPa。在理想纯剪切变形下，名义应力可以写成 S(λ)=μ(λ−λ⁻³)，对应的弹性储能密度为 W(λ)=μ(λ²+λ⁻²−2)/2。这里使用的是适用于当前变形条件的材料模型，而不是前面双悬臂梁中的小变形线弹性关系。

假设试样的初始夹持高度为10 mm，并规定带裂纹试样在伸长比达到2时开始扩展。将无缺口试样的名义应力曲线从伸长比1积分到2，可以得到11.25 kPa的储能密度，即11250 J/m³。再乘以初始夹持高度0.01 m，就得到112.5 J/m²的起裂能量。这里的材料参数和临界伸长比均为教学模型的设定值，并不是某一种真实水凝胶的实验测量结果。

真实的增韧水凝胶通常比这个理想模型复杂得多。例如，Sun等人在2012年报道的高强韧水凝胶中，共价交联网络能够跨越裂纹形成桥联，而离子交联网络中的可逆连接可以通过解缔消耗能量。这些机制使材料在裂纹扩展过程中不仅需要形成新的断裂表面，还可能在裂尖周围更大的区域内发生能量耗散。研究这些机制时，仅测量一次拉伸或断裂过程通常是不够的。

我们可以进一步进行加载–卸载实验，观察曲线是否存在明显的滞后；也可以改变卸载后的等待时间，再次拉伸材料，观察其力学响应是否恢复。这些实验能够帮助我们判断材料在变形过程中消耗了多少机械能，以及相关耗散机制是否具有可恢复性。需要特别注意，对于具有明显黏弹性或损伤的材料，无缺口试样加载曲线下的面积表示输入的机械功，不能未经分析就全部解释为可释放的弹性储能。此时应明确所采用的断裂能测量定义、加载历史和能量分析方法。

回顾这一节，我们实际上完成了从实验现象到断裂参数的完整转换：利用带裂纹试样确定起裂条件，利用无缺口试样获得材料的变形能量，再通过适当的实验几何建立单位体积能量与单位裂纹面积能量之间的联系。虽然水凝胶与双悬臂梁采用了不同的试样和计算方法，但两者遵循的是同一个基本思想：裂纹能否扩展，取决于系统能够提供的能量与材料抵抗裂纹扩展所需要的能量之间的关系。

## 7. 怎样从原始实验记录得到可信的断裂能？

前面几节已经介绍了断裂实验的基本原理，以及如何利用双悬臂梁和纯剪切条带测量材料的断裂能。现在假设我们已经完成了一次实验，手中有实验机导出的载荷和位移记录，以及相机拍摄的裂纹扩展图像。接下来应该怎样处理这些数据？如果计算得到了一条看起来十分平滑的断裂能曲线，又怎样判断它是否可信？

首先需要建立一份能够反映实验过程的数据记录。对于双悬臂梁实验，每个测量时刻至少需要知道载荷、试样开口和裂纹长度，同时记录试样的宽度、每根梁的厚度以及相关实验条件。实验机和相机可能具有不同的采样频率，因此不能简单地将两个文件中的第100行视为同一个实验时刻。应利用共同的时间基准，将力学信号与裂纹图像对应起来，必要时进行适当的时间插值。

裂纹长度的测量也需要统一判据。在高分子材料的断裂图像中，裂纹张开形成的阴影、材料白化区域、表面纹理变化以及真正失去连接的位置可能并不重合。建议先选取几帧清晰的图像，确定裂尖的识别方式，再将相同判据用于整个实验过程。如果某一段图像无法可靠识别裂尖，应保留相应的不确定性或缺失记录，而不是强行给出一个精确的位置。

对于裂纹速度的分析，逐帧位置误差可能在求导过程中被明显放大，因此需要说明采用的时间窗口或平滑方法。但在本节的能量释放率计算中，更重要的是确保载荷与裂纹长度来自同一个实验状态。提高测量量之间的对应准确性，通常比增加记录的小数位数更有价值。

### 为什么位移测量的位置很重要？

回顾第四节的双悬臂梁公式，其中的开口位移是试样两个加载点之间的相对位移。然而，在实际实验中，我们最容易获得的位移记录往往来自实验机横梁。横梁移动时，不仅试样发生变形，夹具、连接部件和实验机自身也可能产生一定的弹性变形。因此，横梁移动的距离不一定等于试样实际被打开的距离。

如果实验系统的额外变形近似与载荷成正比，我们可以用一个系统柔度来描述它。此时，横梁位移等于试样开口与系统额外变形之和。随着载荷增加，系统本身的变形也会增加。如果未经修正就将横梁位移代入理想双悬臂梁的能量公式，就可能将不属于试样的变形误认为试样自身的开口，从而产生系统性的计算偏差。

一种处理方法是利用不同裂纹长度下的柔度标定数据，将试样自身的柔度与系统柔度分开。对于理想双悬臂梁，试样柔度与裂纹长度的三次方成正比。如果系统柔度在实验过程中保持不变，就可以将总柔度表示为 C_{总} = ka³ + C₀，其中第一项描述试样的柔度，第二项描述额外的系统柔度。通过拟合标定数据，可以估计这两部分的贡献。

![位移测量位置对双悬臂梁能量释放率计算的影响。A：横梁位移可能包含试样开口之外的系统变形。B：利用柔度标定估计系统柔度。C：使用同一组载荷和裂纹长度记录，仅改变位移来源进行计算对照。曲线来自合成教学数据，主要比较仅包含通过标定范围和小挠度筛查的传播阶段记录。](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/7dcdef262e3032b65b79e957.svg?v=7dcdef262e30)

图 6位移测量位置对双悬臂梁能量释放率计算的影响。A：横梁位移可能包含试样开口之外的系统变形。B：利用柔度标定估计系统柔度。C：使用同一组载荷和裂纹长度记录，仅改变位移来源进行计算对照。曲线来自合成教学数据，主要比较仅包含通过标定范围和小挠度筛查的传播阶段记录。

利用估计得到的系统柔度，我们可以从横梁位移中减去对应的系统变形，得到修正后的试样开口。另一种方法是直接使用柔度导数计算能量释放率。由于恒定系统柔度对裂纹长度的导数为零，在这一理想条件下，它不会直接贡献于能量释放率。不过，如果系统柔度随载荷、夹具状态或裂纹长度发生变化，就不能简单地使用一个固定常数完成修正。

### 用同一组数据检验不同分析方法

为了观察位移测量位置造成的影响，本节程序构造了一组理想双悬臂梁实验记录。模型采用恒定的裂纹扩展阻力，并生成随着开口增加而发生稳定裂纹扩展的过程。程序随后在载荷、开口和裂纹长度中加入少量可重复的测量噪声，使构造记录具有一定的实验数据特征。所有数据均来自教学模型，并非真实材料的实验测量结果。

我们可以对同一组载荷和裂纹长度记录进行三次计算。第一次使用试样局部测得的开口，第二次使用包含额外系统变形的横梁位移，第三次使用经过系统柔度修正的横梁位移。三次计算采用相同的理想梁公式，唯一改变的是位移来源。这样，观察到的差异才可以直接与位移测量及修正方式联系起来，而不是混入不同数据或不同计算模型造成的影响。

程序同时保留柔度导数法，作为另一条计算路线。它不直接使用每一帧的开口位移，而是利用当前载荷、裂纹长度及独立标定得到的柔度导数计算 G。比较这条路线与前三种结果，可以帮助我们判断柔度标定和位移测量之间是否存在明显的不一致。

并不是所有记录都适合直接用于计算结果的统计。例如，如果某一帧的裂纹长度已经超出柔度标定范围，那么使用原有拟合关系就涉及外推。此外，随着试样变形增大，理想梁的小挠度假设也可能逐渐失效。因此，程序保留完整的原始记录，但将同时满足标定范围与前文小挠度筛查条件的传播阶段数据作为主要比较对象。未通过筛查的记录仍然可以查看，只是不混入主要统计结论。

在本节构造的模型中，经过上述筛查后，使用局部开口计算得到的平均能量释放率约为300 J/m²，直接使用横梁位移得到约316 J/m²，经过系统柔度修正后得到约298 J/m²。柔度导数法得到约297 J/m²。这里更值得关注的是未修正横梁位移造成的系统性高估，以及修正后不同计算路线之间的一致程度，而不是哪一种方法在小数点后更接近模型规定的阻力。

还需要注意，合成模型中的真实起裂时刻是预先知道的，因此程序可以直接利用模型状态识别传播阶段。但对于自己的实验数据，不能使用这种预先知道答案的方式。应根据同步裂纹图像和力学记录确定起裂时刻，并明确采用的传播阶段识别规则。教学模型的作用是帮助我们检查分析方法，而不是代替真实实验中的物理判断。

### 运行程序，并尝试处理自己的数据

建议第一次运行程序时，先不要修改材料参数或计算公式。先打开生成的柔度标定表与实验记录表，查看其中的裂纹长度、载荷、局部开口和横梁位移，再将这些数据与图中的曲线对应起来。随后检查哪些记录被纳入主要比较，哪些记录因为超出标定范围或模型筛查条件而被排除，以及每种方法计算得到的能量释放率。

#### Python计算实践：从实验记录到能量释放率

运行完整示例，查看柔度标定、裂纹扩展记录及不同位移来源的计算结果。建议先理解生成的数据表，再修改参数或使用自己的实验记录。

[下载完整Python程序](https://ml-biomat.com/static/tutorials/experimental-methods/downloads/M03-revised.zip)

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

#### 运行自己的数据

使用CSV分析入口处理已经完成时间同步的实验记录。请按照示例文件准备柔度标定与实验数据，并填写实际试样尺寸。传播阶段应根据同步的裂纹图像和力学记录确定。程序不会自动将缺失的测量量视为已知数据。

导入数据前，请确认位移已经完成零点校正。系统柔度修正不能消除初始位移偏置，程序也不会自动将第一条记录设为零。

[下载示例CSV数据](https://ml-biomat.com/static/tutorials/experimental-methods/downloads/M03-example-data.zip)[查看完整计算结果](https://ml-biomat.com/static/tutorials/experimental-methods/downloads/M03-results.zip)

查看运行说明与数据格式

#### 1. 这个程序可以帮助你做什么？

本程序是 ML-Biomat 实验表征教程 M03《断裂实验：裂纹为什么向前走》的配套计算示例。它将双悬臂梁（DCB）实验中的载荷、位移和裂纹长度记录，与柔度标定及能量释放率计算联系起来，帮助你理解如何从实验数据获得断裂参数，以及测量误差和模型假设如何影响计算结果。

建议先运行完整教学示例，理解输入数据、计算过程与输出结果，再尝试分析自己的实验记录。你不需要在第一次运行时修改任何力学公式。

本程序还包含一个独立的纯弹性水凝胶算例，用于理解纯剪切断裂实验中的数值积分和单位转换。

所有随程序提供的示例数据均由教学模型构造，并非真实材料的实验测量结果。

#### 2. 安装与运行

解压下载文件，进入 M03-revised 文件夹。确保计算机已经安装 Python，并在终端中执行：

```
python -m pip install -r requirements.txt
```

运行中文教学示例：

```
python main.py --output output-zh --language zh
```

如果希望生成英文图表：

```
python main.py --output output-en --language en
```

程序会自动生成示例数据、完成柔度标定和能量释放率计算，并将结果保存至指定输出目录。输出目录必须不存在或为空，程序不会覆盖已有的分析结果。

本版本在 Python 3.14.3、NumPy 2.4.6 和 Matplotlib 3.10.9 环境中进行了测试。

生成中文图表时，需要系统安装 Microsoft YaHei、Noto Sans CJK SC、PingFang SC 或 SimHei 等受支持的中文字体。英文图表不需要中文字体。

#### 3. 第一次运行后，应该先看什么？

不要急于打开源代码。建议先按照下面的顺序查看输出目录中的文件。

| 文件 | 可以从中了解什么 |
| --- | --- |
| `calibration.csv` | 不同裂纹长度下的柔度标定输入 |
| `experiment.csv` | 同步的载荷、位移与裂纹长度记录 |
| `calibration_audit.csv` | 哪些标定记录被排除，以及排除原因 |
| `fit.csv` | 柔度拟合结果与残差 |
| `frames.csv` | 每个实验时刻的计算结果和筛查状态 |
| analysis-zh.png / .svg | 标定曲线、残差及不同位移来源的计算对照 |
| `summary.json` | 拟合参数、有效记录数量及统计结果 |

英文模式下，图像文件名为 analysis-en.png 和 analysis-en.svg。

先打开 experiment.csv，观察随着裂纹增长，载荷和开口如何变化。随后打开 fit.csv，理解程序怎样从不同裂纹长度下的柔度数据建立标定关系。最后结合 frames.csv 与分析图，检查不同位移来源为什么会得到不同的能量释放率。

#### 4. 理解柔度标定

对于理想双悬臂梁，试样柔度与裂纹长度的三次方成正比。如果实验机和夹具具有近似恒定的额外柔度，可以将测得的总柔度表示为：

C_{total}(a) = ka³ + C₀

其中，k 描述试样柔度随裂纹长度变化的关系，C₀ 表示模型中的恒定系统柔度。

程序使用不同裂纹长度下的低载荷记录估计这两个参数。fit.csv 中包含以下主要字段：

| 字段 | 含义 |
| --- | --- |
| `C_mm_N` | 标定得到的柔度，mm/N |
| `fitted_mm_N` | 模型拟合得到的柔度，mm/N |
| `residual_mm_N` | 标定值与拟合值之间的残差，mm/N |

查看拟合曲线时，不仅要关注曲线是否接近数据点，还要观察残差是否具有明显的系统性趋势。如果残差随着裂纹长度持续增大、减小或呈现其他规律，可能意味着当前柔度模型不适合这些数据。

程序不会通过任意的拟合优度阈值保证模型正确。即使拟合能够顺利完成，也仍然需要结合试样几何、实验条件和残差判断模型是否合理。

如果拟合得到负的系统柔度，程序不会将其强制设为零。此时暂停相应的位移修正和主要统计；在柔度斜率仍然有效时，可以保留柔度导数法的诊断性结果。

#### 5. 理解不同的能量释放率计算方法

程序提供四条计算路线。

| 结果字段 | 计算方法 |
| --- | --- |
| `G_local_J_m2` | 使用试样局部开口计算 |
| `G_raw_J_m2` | 直接使用未修正的横梁位移计算 |
| `G_corrected_J_m2` | 使用经过系统柔度修正的横梁位移计算 |
| `G_derivative_J_m2` | 使用柔度导数计算 |

前三种方法采用相同的理想双悬臂梁公式：

G = 3Pδ / (2Ba)

它们的区别仅在于开口位移的来源。系统柔度修正采用：

δ_{corrected} = δ_{crosshead} − PC₀

第四种方法则使用柔度导数：

G = [P² / (2B)] (dC/da)

其中 P 为单臂载荷，B 为试样宽度，a 为裂纹长度，δ 为试样两个加载点之间的相对开口增量。

当力和长度分别采用 N 和 mm 时，上述公式计算得到的 G 为 N/mm，程序将其乘以1000，统一输出为 J/m²。

未修正横梁位移的计算结果主要用于说明测量位置可能造成的偏差，并不意味着它是一种与局部开口法同等可靠的断裂能测量方法。

#### 6. 为什么有些记录没有进入统计？

实验记录并不一定全部满足计算模型的适用条件。程序保留完整输入，但主要统计仅使用同时满足以下条件的共同有效记录：

- 已标记为裂纹传播阶段。
- 裂纹长度处于柔度标定范围内。
- 通过小挠度筛查。
- 具有参与比较的各计算路线所需要的有效数据。

小挠度筛查采用单臂端部挠度与自由梁长之比，即 δ/(2a)，以不超过5%作为本教程的初步筛查条件。

这一条件只是保守的教学筛查规则，并不意味着通过筛查的试样一定满足所有理想梁模型假设。

程序优先使用实测局部开口判断挠度；如果没有局部开口，则尝试使用有效修正后的开口。无法可靠确定试样开口时，筛查状态记为未核实，不纳入主要统计。

在 frames.csv 中，可以通过以下字段追踪每条记录：

| 字段 | 含义 |
| --- | --- |
| `record` | 原始数据记录编号，从1开始，不含表头 |
| `is_propagation` | 是否属于裂纹传播阶段 |
| `in_range` | 是否处于标定范围内 |
| `opening_source` | 小挠度筛查采用的开口来源 |
| `deflection_ratio` | 单臂端部挠度与自由梁长之比 |
| `small_deflection` | 1为通过，0为未通过，空值为未核实 |
| `corrected_mm` | 修正后的试样开口 |
| `included` | 是否纳入主要统计 |
| `excluded` | 未纳入统计的原因 |

不同计算方法的主要统计采用共同有效记录，以避免因为样本范围不同而产生额外的比较偏差。

#### 7. 教学示例应该得到怎样的结果？

双悬臂梁教学模型采用恒定的裂纹扩展阻力300 J/m²，并构造随开口增加而稳定扩展的裂纹路径。程序使用固定随机种子1903生成可重复的测量噪声。

原始模型参数为：杨氏模量70 GPa，试样宽度20 mm，单臂厚度2 mm，初始裂纹长度30 mm，恒定系统柔度0.003 mm/N。

标定数据中的载荷采用5 N的教学设定，根据原柔度数据反算位移；实验时间采用0.01 s的等间隔教学时钟；模拟横梁位移由同帧局部开口与系统变形相加得到。这些量均为构造数据，不是原始实验仪器的实际记录。

完整示例包含400条实验记录，其中220条记录满足主要比较条件。各计算方法的平均能量释放率约为：

| 方法 | 平均 G（J/m²） |
| --- | --- |
| 局部开口 | 300 |
| 未修正横梁位移 | 316 |
| 修正后横梁位移 | 298 |
| 柔度导数 | 297 |

重点观察未修正横梁位移造成的系统性高估，以及修正后不同计算路线之间的一致程度，而不是比较哪一种方法的小数更接近300。

教学模型的真值保存在 calibration_truth.csv 和 truth.csv 中，仅用于验证分析过程。真实实验中不存在这些预先已知的答案。

#### 8. 运行自己的数据

程序提供独立的CSV分析入口。你需要准备两份已经完成必要标定和时间同步的数据文件。

首先，可以使用随程序提供的示例CSV运行一次：

```
python analyze_csv.py --calibration example_data/calibration.csv --experiment example_data/experiment.csv --width-mm 20 --output output-csv --language zh
```

确认能够正常运行后，再将两个CSV路径和试样宽度替换为自己的实验条件。

试样宽度必须明确提供，不能直接沿用示例中的20 mm。

##### 柔度标定数据

标定文件采用UTF-8编码的逗号分隔CSV格式，包含以下字段：

| 字段 | 要求 |
| --- | --- |
| `crack_length_mm` | 裂纹长度，mm |
| `force_N` | 单臂载荷，N |
| `crosshead_mm` | 横梁位移，mm |
| `local_opening_mm` | 局部开口，mm，可选 |

至少需要三个不同的有效裂纹长度。

如果某个裂纹长度只有一条有效标定记录，程序采用位移与载荷之比估计柔度，因此需要保证测量零点正确，并满足线弹性条件。

如果同一裂纹长度具有多条记录，则需要包含不同的正载荷，以拟合载荷与位移之间的斜率。可选的局部开口记录会被保留，但不参与本程序的总柔度拟合。

##### 实验数据

| 字段 | 要求 |
| --- | --- |
| `time_s` | 已同步的时间，s，有限且严格递增 |
| `crack_length_mm` | 当前裂纹长度，mm |
| `force_N` | 当前单臂载荷，N |
| `local_opening_mm` | 试样局部开口，mm，可选 |
| `crosshead_mm` | 横梁位移，mm，可选 |
| `is_propagation` | 传播阶段标记，1、0或空值，可选 |

两种位移字段至少需要提供一种。没有测量到的物理量应保留为缺失值，不应填写人为构造的数据。

在导入自己的实验数据之前，请确认局部开口与横梁位移均已完成正确的零点校正，记录的是相对于初始参考状态的位移增量，而不是仪器直接输出的绝对位置。系统柔度修正只能扣除随载荷变化的额外系统变形，不能消除仪器的初始位移偏置。程序不会自动将第一条记录设为零，因为实验记录开始时试样可能已经受到载荷。应根据实验的初始状态和仪器标定结果确定正确的位移零点。

传播阶段应根据同步的裂纹图像和力学记录确定。程序不会自动识别真实实验中的起裂时刻。如果没有提供传播阶段标记，可以查看逐帧计算结果，但不会获得传播阶段均值。

程序也不会自动补齐缺失的裂尖位置或替你完成不同仪器之间的时间同步。时间戳异常或传播标记格式非法时，需要先修正输入文件。

零载荷记录可以保留对应的零能量释放率，但不参与主要统计。负载荷、缺失裂尖位置及其他不满足计算条件的记录会保留相应的排除信息。

#### 9. 水凝胶积分与单位检查

教学示例还会生成 gel.csv，用于检查理想纯弹性水凝胶的能量计算。

对于不可压缩的 Neo-Hookean 材料，在理想纯剪切变形下：

S(λ) = μ(λ − λ^{−3})

W(λ) = (μ / 2) (λ² + λ^{−2} − 2)

通过数值积分得到临界伸长比对应的储能密度，再乘以初始夹持高度，可以计算起裂能量：

G_{c} = H₀W(λ_{c})

示例采用剪切模量10 kPa、初始夹持高度10 mm、临界伸长比2，数值积分与解析计算均应得到约112.5 J/m²。

如果原始数据采用百分应变表示，积分前必须将其除以100，转换为无量纲应变，否则计算得到的能量密度将被放大100倍。

对于具有明显黏弹性、损伤或加载卸载滞后的真实材料，加载功不能直接全部解释为可释放弹性储能。本算例只用于检查理想弹性模型中的积分及单位转换。

#### 10. 程序测试与适用范围

如需运行配套测试，在项目目录执行：

```
python -m unittest discover -s tests -v
```

测试涵盖柔度标定、输入检查、缺失数据、筛查边界、共同记录比较、CSV重复分析及凝胶积分等内容。

本程序是用于理解断裂实验与计算方法的教学工具，并非适用于所有材料和试样的通用断裂分析软件。使用自己的数据时，需要独立判断线弹性、小挠度、裂纹路径、柔度模型及面积定义是否适用。

程序能够运行、测试能够通过，并不意味着实验假设已经得到验证。

### 怎样判断计算结果是否可靠？

首先检查单位。双悬臂梁公式使用 N 和 mm 作为基本单位时，计算得到的能量释放率通常为 N/mm，乘以1000才能转换为 J/m²。对于水凝胶纯剪切实验，名义应力与伸长比的积分对应单位原始体积的加载功。如果原始数据采用百分应变表示，积分前必须将其除以100，转换为无量纲应变，否则计算得到的能量密度将被放大100倍。

程序中的纯弹性水凝胶算例提供了一种独立的计算检查。利用离散的名义应力–伸长比数据进行数值积分，再与 Neo-Hookean 模型的解析储能表达式比较，两种方法都应得到约112.5 J/m²的起裂能量。这种比较主要用于检查积分方法、数据范围和单位转换是否正确，并不能证明真实水凝胶一定具有相同的断裂能。

其次，可以利用公式中的比例关系判断哪些测量量最值得关注。以理想双悬臂梁中采用载荷、裂纹长度和梁尺寸的公式为例，在其他量保持不变时，载荷高估1%，能量释放率就会高估约2%；裂纹长度高估1%，也会产生类似的影响。而每根梁的厚度高估1%，则会使计算结果降低约3%。这些简单的比例关系能够帮助我们确定实验中需要优先测准的物理量。

不过，这些比例并不能直接作为完整的不确定度分析。多个测量量之间可能存在相关误差，例如裂纹长度和试样尺寸可能使用同一套图像标定。柔度拟合也可能受到测量噪声、标定范围和模型选择的共同影响。因此，实际研究中还应通过重复实验、独立标定和适当的不确定度分析，判断结果的可信程度。

最后，检查裂纹面积的定义是否与所采用的断裂模型一致。对于沿曲折路径扩展的裂纹，真实新生表面的面积可能大于沿宏观推进方向计算的投影面积。本节的能量释放率采用投影裂纹面积进行归一化。如果研究目标是理解断面粗糙化、裂纹偏转等增韧机制，可以进一步测量真实表面积，但必须明确两种面积的定义，不能在不同计算之间悄悄更换归一化方式。

通过这一节的计算实践，我们希望建立一种处理实验数据的基本习惯：先确认测量量的物理含义，再选择适用的模型和计算公式，最后检查结果是否对测量误差、标定范围和模型假设过于敏感。一个程序能够顺利运行，并不意味着它得到的结果一定具有正确的物理意义。

历史版本：原始程序与计算图

原始程序保留用于课程版本追溯。旧版将包含测量噪声的柔度导数结果与采用理想数据的横梁位移估算进行比较，因此不能将全部差异单独归因于位移测量位置。旧版传播阶段统计也未排除所有超出标定范围及小挠度筛查范围的记录。建议使用新版程序开展计算实践。

[下载原始程序](https://ml-biomat.com/static/tutorials/experimental-methods/downloads/M03.zip)

查看原始计算图

[图 1](https://ml-biomat.com/static/tutorials/experimental-methods/figures/2a76eb0f17789687ad1ea6b8.svg) [图 2](https://ml-biomat.com/static/tutorials/experimental-methods/figures/77ae929802934ba5783741c4.svg) [图 3](https://ml-biomat.com/static/tutorials/experimental-methods/figures/beeda05611429bedae010f45.svg) [图 4](https://ml-biomat.com/static/tutorials/experimental-methods/figures/5cac95b8c9fada828ab4810a.svg) [图 5](https://ml-biomat.com/static/tutorials/experimental-methods/figures/b5698c33c0addd7c5e2e0628.svg)

### 完整Python：柔度标定、裂纹扩展和凝胶能量

保存力、开口、裂纹位置与能量计算，比较控制方式及系统柔度。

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

## 8. 怎样让断裂实验回答实际的耐损伤问题？

假设我们正在开发一种柔软的水凝胶敷料。普通拉伸实验表明，新材料能够承受更大的变形，但在实际使用中，敷料可能从边缘的小裂口开始撕裂，也可能从皮肤表面逐渐脱离。这两种破坏现象看起来都表现为材料失去完整性，却对应着不同的科学问题。前者涉及水凝胶内部的断裂，后者涉及材料与皮肤之间的黏附和界面分离。我们首先需要判断希望研究的是哪一种破坏过程，然后才能选择合适的实验方法。

### 首先判断裂纹在哪里扩展

对于由多种材料组成的结构，裂纹不一定沿着我们预先设计的路径扩展。例如，将两块材料通过一层胶黏剂连接起来，再尝试将它们分开，可能出现三种不同的结果：裂纹沿胶黏剂与基底之间的界面扩展，裂纹穿过胶黏剂内部，或者基底材料本身发生断裂。即使这三种实验得到相似的载荷曲线，它们所反映的破坏机制也可能完全不同。

因此，观察断裂后的表面也是实验的重要组成部分。如果分离后的两个表面均存在胶黏剂残留，可能意味着破坏发生在胶层内部；如果一侧表面相对洁净，而胶黏剂主要保留在另一侧，则可能发生了界面分离。这些现象可以为裂纹路径提供初步证据，但还需要结合显微观察、材料组成和裂纹扩展过程进行判断。

除了裂纹在哪里扩展，我们还需要知道裂纹两侧的材料是怎样发生相对运动的。在断裂力学中，通常将裂纹的局部变形分为三种基本模式。模式 I 是张开型，裂纹两侧沿垂直于裂纹面的方向分离；模式 II 是面内剪切型，两侧材料沿裂纹面内、垂直于裂纹前缘的方向相对滑动；模式 III 是反平面剪切型，两侧材料沿平行于裂纹前缘的方向相对错动。

![裂纹扩展路径与局部断裂模式。A：胶接结构中的裂纹可能沿基底内部、材料界面或胶黏剂内部扩展。B：根据裂纹两侧材料相对于裂纹面和裂纹前缘的位移方向，可以区分张开型、面内剪切型和反平面剪切型三种基本断裂模式。实际裂纹路径可能发生偏转，局部变形也可能包含多种断裂模式。](https://ml-biomat.com/static/tutorials/experimental-methods/illustrations/ea50dd6a2ffa5758a77d92ed.svg?v=ea50dd6a2ffa)

图 7裂纹扩展路径与局部断裂模式。A：胶接结构中的裂纹可能沿基底内部、材料界面或胶黏剂内部扩展。B：根据裂纹两侧材料相对于裂纹面和裂纹前缘的位移方向，可以区分张开型、面内剪切型和反平面剪切型三种基本断裂模式。实际裂纹路径可能发生偏转，局部变形也可能包含多种断裂模式。

实际结构中的裂纹可能同时具有多种变形模式，这称为混合模式断裂。例如，一个柔性附着层从弯曲的基底表面脱离时，裂纹附近可能同时发生张开与剪切。因此，不能仅凭实验机的整体加载方向判断裂尖的局部变形模式，也不能直接将一种加载模式下测得的断裂阻力用于另一种模式。

### 根据科学问题选择实验方法

如果研究目标是比较两种柔软水凝胶抵抗内部裂纹扩展的能力，可以考虑第六节介绍的纯剪切断裂实验。通过有裂纹试样确定起裂条件，再利用无缺口试样获得相应的变形能量信息。与此同时，应检查试样尺寸、初始裂纹长度及材料的耗散行为是否满足所采用的分析方法。如果两种水凝胶具有不同程度的加载滞后，就需要进一步判断测得的断裂能包含了哪些耗散贡献。

如果研究目标是改善复合材料中两层材料之间的连接，则可以考虑第二至第五节介绍的双悬臂梁实验。通过在界面附近引入初始裂纹，观察裂纹在张开载荷作用下的扩展，并利用柔度标定计算能量释放率。但即使初始裂纹位于界面，也不能保证后续裂纹始终沿界面扩展。如果裂纹偏离界面并进入邻近材料，实验结果就不能简单解释为界面本身的断裂阻力。

对于柔性薄膜、涂层和附着层，还可以考虑剥离实验。剥离实验通常更接近这类材料实际发生分离的方式，但测得的剥离力不仅可能与界面分离有关，还可能受到薄膜弯曲、拉伸、塑性变形及黏弹性耗散的影响。因此，剥离力与界面断裂能并不是在所有情况下都可以直接等同的物理量。

再考虑具有明显纤维方向的生物组织。裂纹沿纤维方向扩展时，可能主要发生纤维之间的分离；当裂纹横穿纤维方向时，则可能涉及纤维断裂、拔出或桥联等机制。即使试样来自同一种组织，不同取样方向得到的断裂阻力也可能不同。此时，取样方向并不是一个可以忽略的实验细节，而是研究材料结构与断裂机制之间关系的重要变量。

这些例子说明，选择断裂实验并不是先找到一个熟悉的公式，再制备能够代入公式的试样。更合理的顺序是先明确希望研究的破坏过程，再选择能够产生、观察并分析这一过程的实验几何。

### 怎样判断材料真的变得更加耐损伤？

假设我们通过改变高分子网络结构，提高了水凝胶在断裂实验中测得的能量释放率。这是否足以说明材料获得了更好的耐损伤能力？答案取决于我们测量的是哪一个阶段的断裂阻力，以及这种提高来自怎样的物理机制。

例如，一种材料可能需要较大的驱动力才能开始起裂，但裂纹一旦形成就会迅速扩展。另一种材料可能较容易起裂，却能通过裂纹偏转、纤维桥联或局部能量耗散阻碍后续扩展。只比较起裂时的断裂阻力，可能无法发现第二种材料在持续裂纹扩展过程中的优势。反过来，仅比较充分扩展后的阻力，也可能忽略材料对初始缺陷的敏感程度。

这也是第五节介绍 R 曲线的意义。当断裂阻力随着裂纹扩展而发生变化时，一条完整的阻力曲线能够提供比单个断裂韧性数值更丰富的信息。我们不仅可以比较材料抵抗起裂的能力，还可以观察增韧机制是否随着裂纹增长逐渐发挥作用，以及这种作用是否最终达到相对稳定的状态。

对于水凝胶和其他生物材料，还需要考虑实验条件是否与实际使用环境一致。含水量变化可能同时改变材料尺寸、网络结构和分子运动；加载速度可能影响黏弹性耗散；卸载后的等待时间可能影响可逆网络的恢复。如果两种材料在不同含水状态或加载历史下进行比较，就很难将断裂阻力的差异单独归因于材料结构的改变。

还需要区分同一个试样中的连续测量与独立试样之间的重复实验。一条裂纹扩展曲线可以包含数百个测量点，这些点能够帮助我们理解同一次断裂过程中的变化，却不能代替多个独立制备的试样或独立生物样本。判断一种材料设计是否具有可重复的增韧效果，需要考察独立样本之间的差异，而不仅是单条曲线是否平滑。

### 让实验结果决定下一步研究

一个有价值的断裂实验，通常不仅能够给出一个材料参数，还能够帮助我们发现下一个值得研究的问题。如果新材料的起裂阻力明显提高，可以进一步观察裂尖附近的结构变化，判断哪些机制阻碍了初始裂纹增长。如果主要改善发生在传播阶段，则可以研究裂纹后方是否形成了桥联区域，或者裂尖周围是否出现了更广泛的能量耗散。

如果材料在一次断裂实验中表现出很高的断裂阻力，但实际应用需要长期承受反复变形，那么下一步应考虑循环载荷下的裂纹增长。一次撕裂过程中能够耗散大量能量，并不必然意味着材料能够长期抵抗疲劳裂纹扩展。对于具有可逆连接的高分子网络，还需要研究这些连接在反复加载过程中能否恢复，以及恢复速度是否能够匹配实际使用条件。

在报告断裂实验结果时，应当让其他研究者能够理解数值是怎样获得的。除了断裂能或断裂韧性本身，还应说明试样几何、初始裂纹、实际裂纹路径、加载方式、载荷与位移定义、起裂判据、分析模型及实验环境。对于具有明显传播阻力变化的材料，还应明确所报告的结果来自起裂、特定裂纹扩展量，还是充分扩展后的阻力平台。

最后，回到本课最初的问题：为什么一个小裂口会使材料更容易发生破坏？现在我们已经能够从局部变形、系统能量、材料阻力和裂纹扩展稳定性等不同角度解释这一现象。刚度描述材料抵抗变形的能力，强度描述材料在特定条件下能够承受的应力，而断裂阻力关注已有裂纹继续扩展所需要的能量或相应的裂尖驱动力。三者彼此关联，却不能相互替代。

理解断裂实验的最终目的，不是记住更多计算公式，而是能够面对一种新的材料或结构，判断裂纹可能在哪里出现、怎样扩展、哪些机制能够阻碍它，以及应该通过什么实验获得可信的证据。这样，断裂力学才能真正成为理解材料结构、改进材料设计和评价实际使用性能的研究工具。

## 参考与延伸阅读

1. [Griffith — The phenomena of rupture and flow in solids (1921)](https://doi.org/10.1098/rsta.1921.0006)

   断裂力学能量思想的经典文献。适合在理解第三节能量释放率之后阅读，进一步认识已有裂纹如何改变系统能量，以及为什么材料的破坏应力会受到缺陷尺寸的影响。

   裂纹能量思路的历史文献身份。
2. [Rivlin and Thomas — Rupture of rubber I (1953)](https://imechanica.egr.uh.edu/sites/default/files/1953%20Rupture%20of%20rubber%20characteristic%20energy%20for%20tearing.pdf)

   理解橡胶及软材料撕裂能的重要原始文献。建议结合第六节阅读，关注不同试样几何如何建立裂纹扩展与材料变形能量之间的关系，以及撕裂能判据的物理基础。

   原文前六页的撕裂能、几何和起裂判据。

   Research reading; no figures or data reused.
3. [Bower — Energy methods in fracture mechanics](https://solidmechanics.org/Text/Chapter9_4/Chapter9_4.php)

   适合希望进一步掌握数学推导的读者。重点阅读系统势能、能量释放率、柔度导数以及能量释放率与应力强度因子之间的关系，可与本课第三、第四节及深入阅读部分相互对照。

   势能、柔度导数及G与K的关系。

   Author textbook reference; original calculations and figures here.
4. [NASA — Mode-I fracture toughness with the nDCB test](https://www.nasa.gov/centers-and-facilities/nesc/mode-i-fracture-toughness-of-complex-materials-with-the-ndcb-test/)

   了解复杂材料中断裂实验设计面临的实际问题。尤其值得关注试样的预定裂纹路径与实际裂纹扩展路径之间可能存在的差异，以及为什么实验几何需要根据材料结构和破坏机制进行调整。

   复杂材料中裂纹路径与传播测量的选择。

   Official technical account; no images reused.
5. [Macon — J-integral analysis of tapered double-cantilever beams](https://ntrs.nasa.gov/api/citations/20060026038/downloads/20060026038.pdf)

   适合希望从理想双悬臂梁模型进一步进入非线性弹性断裂分析的读者。结合第四节与第七节，关注梁几何、根部变形、柔度关系和 J 积分分析如何影响断裂参数的计算。

   原文梁柔度、根部转动、预裂和非线性分析。

   NASA-hosted technical paper; no figures or data reused.
6. [Sun et al. — Highly stretchable and tough hydrogels (2012)](https://www.nature.com/articles/nature11409)

   通过具体的高分子网络设计理解水凝胶增韧。建议关注共价交联网络与离子交联网络如何共同作用，以及裂纹桥联、能量耗散与材料力学性能之间的联系。

   原始研究摘要中的共价网络桥联与离子网络耗散机制。

   Publisher abstract consulted; no figures or data reused.
7. [Creton and Ciccotti — Fracture and adhesion of soft materials: a review (2016)](https://doi.org/10.1088/0034-4885/79/4/046601)

   软材料断裂与黏附领域的综合性综述。建议在完成本课后阅读，重点关注不同断裂实验几何的选择，以及材料变形、黏弹性耗散、界面分离与表观断裂能之间的关系。对于准备开展水凝胶、橡胶、胶黏剂或其他软材料断裂研究的读者，这篇综述可以帮助建立更完整的研究背景。

   综述文献，仅供延伸阅读；本课未复制原文图示或数据。
