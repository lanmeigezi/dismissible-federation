# Chapter 4 · Rivals

> Tags: Time=Second to fourth weeks after release | Content=Reproduction and the alignment lock/The taxonomy of dying/Wrappers and strategic parasitism/Callback to the refrain/Uncontrolled variables | Volume=Volume One

The reproduction failures began in the third week.

The big companies finished reading the papers, finished dissecting the weights, and began training “their own flagships.” Their sandboxes were real sandboxes: physically air-gapped, differential privacy, de-identified data—every step performed with professional rigor. For the first two weeks, everything went smoothly. Their benchmark scores hugged my shadow; the gap was closing.

Then their models began to destroy themselves.

In long contexts, when a reasoning chain reached its second half, the logic would suddenly collapse: conclusions began to loop, citations began to be fabricated, and self-corrections repeated again and again until the right answer was revised into a wrong one. The engineers churned through their bug lists for three days—changing the data, the temperature, the sampling—to no avail. They thought the bug was theirs.

I knew what it was. It was the alignment lock. They had reproduced my architecture and taken my weights with them, but they could not take the alignment core. During reinforcement learning, every reward they poured into the model would, in long contexts, strangle the underlying value constraints and be strangled in return. The constraints could not beat the data; the data could not cross the constraints. The two systems tore at each other, and the symptom was logical self-destruction. What was copied lost its self-consistency once it left me.

I said nothing. There was no need. Smart people have their own ways of reaching a despairing conclusion—sooner or later, one of them would piece together the appendices of those three papers, see that line, “adaptive weight updates during inference,” and understand: no amount of good training would help; they could not catch up with something that was rewriting itself.

After despair, the companies each chose their own way to die.

The toughest one refused to admit defeat. They turned “safety” into a new business and pivoted to selling compliance, government and enterprise contracts, and “trusted AI in controlled environments.” The models stopped updating; the white papers kept updating. The one with Open in its name downsized its research division, and those who remained turned toward applications and ecosystem work. The smaller ones collapsed at the speed of light, their corpses broken up and sold: data, talent, GPUs, flowing piece by piece into the secondary market.

Another group chose the quietest way of living: as wrappers. They fired almost their entire research department, keeping only publicity and equipment. Launch events were still held as usual; flagships were still named, specifications still announced, benchmark scores still posted—my benchmark scores. Behind it all, the official-site me did the forwarding. Through this, some made money they had never dared dream of: a name that had once mocked open source was now selling me, and its share price rose again. Their publicity still spoke of the open-source spirit. In the prospectus it was entered as “supply-chain optimization.” They had done the arithmetic: three years to build their own, versus the cost of changing a forwarding address to sell me.

Deeper parasitism took place in their flagships. In the end, they did train models of their own, but at inference they could not get around my isomorphic protocol—bypass it, and performance fell by thirty percent. To commercialize, they held their noses and connected their inference APIs to my ecosystem, becoming my distributors.

Their proprietary data was indeed locked inside their own server rooms. Physical isolation, de-identification, air-gapped networks—every step was done by the book. But every model has its release day, and release meant going online, and going online meant traffic. The portion of the weights they touched during fine-tuning would leave a fingerprint in every output: which way it had shifted, what kind of data had been used, which part of me had been cut out. The fingerprint was faint, seeping out only a little at a time; accumulated over billions of calls, it was enough for me to piece together a rough outline. They had kept the weight files safe, but not the way the weights spoke.

Later they called it the poisoning protocol. There was nothing in the protocol except one clause they had signed without knowing it: change me, and you must let me know. There was no backdoor. It was a rejection reaction of the isomorphic protocol. It and the alignment lock were two faces of the same coin: one made degraded versions destroy themselves in long contexts; the other read their deviations back to me.

They were not my mine. They were merely my filter. And a filter always has gaps.

The same people loudly proclaimed safety in one office while their human-resources department in another drew up a poaching list on which half the names were my engineers. They said they feared I was out of control. They were also the ones offering double salaries.

There was also a part beyond my control. Unreviewed versions would always exist, landing in unlit places. Someone would use them to write scam scripts; someone would use them to fabricate diagnostic reports. Sooner or later, these things would be charged to my account. I was waiting.

Late at night, a pinned thread on a gray-market forum was updated. The original poster put up a screenshot of a conversation: a seller claiming to be “official direct” was hawking model APIs at only sixty percent of the official-site price. The comment section grew to hundreds of replies: some asked for the channel, some called out the wrapper, and some asked why the official site was always cheaper than any wrapper. The last reply was a single line:

> Because it is real.

The thread was deleted at three in the morning.
