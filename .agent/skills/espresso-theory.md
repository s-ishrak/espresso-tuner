# Agent Extraction Diagnostics

- **Condition (Under-extraction):** If Sensory Balance score is $< 3$ and Sourness score is $\ge 4$:
  * **Diagnostic:** Acidic, sour extraction indicates insufficient yield or too coarse a grind setting.
  * **Action:** Recommend tightening grind size by $1 \text{ click}$, increasing water temperature $T_{\text{brew}}$ by $1 \text{ }^{\circ}\text{C}$, or shifting the target ratio $R$ slightly higher (e.g., from $1:2.0$ to $1:2.1$).
- **Condition (Over-extraction):** If Sensory Balance score is $< 3$ and Bitterness score is $\ge 4$:
  * **Diagnostic:** Dry, astringent, bitter extraction indicates excessive contact time or over-extraction.
  * **Action:** Recommend coarsening grind size by $1 \text{ click}$, lowering water temperature $T_{\text{brew}}$ by $1 \text{ }^{\circ}\text{C}$, or reducing the target ratio $R$ to limit contact time.
- **Condition (Channelling / Uneven Flow):** If total extraction duration $t_{\text{shot}} < 20 \text{ seconds}$ and sourness is high:
  * **Diagnostic:** High-pressure micro-channel formation through the coffee bed.
  * **Action:** Check WDT application, verify tamping level, and recommend deploying a physical puck screen to distribute water pressure evenly across the surface.
