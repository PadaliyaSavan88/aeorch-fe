# What has to change before the new pricing copy goes live

Status: report only. No backend code was changed. Written with redesign step 2, from the backend as it stood on 2026-12-22.

The redesign's pricing says:

- Free: $0, 20 page credits every month.
- Starter: $29 a month, 1 Site, unlimited page credits, monthly re-scan, alerts.
- Agency: $79 a month, up to 15 client Sites, 5 seats, unlimited page credits, competitor comparison, White-label report, multi-site dashboard.
- Paid plans are limited by Sites, never by pages.

The app enforces something different today. Publishing the new copy as it stands would promise things the app does not do.

## How it works today

| Area | Today |
| --- | --- |
| Where credits live | On the User, not the Organization. Every new User starts with 20. |
| Monthly reset | A daily job resets each User to 20 credits, 30 days after their last reset. Free and Pro both get 20; Pro's amount is marked as a placeholder in the code. |
| Manual scans | Always cost 1 credit per page from the User, capped at their balance. Only admins are exempt. A member of a Starter or Agency Organization still spends credits. |
| Tracking Scans (adding a Site or Competitor) | Free on the Agency plan. On Starter they spend the adding User's credits. |
| User plan | `free` or `pro`. Pro is not one of the new plans. |
| Organization plan | `starter` or `agency`. New Organizations default to Starter with 1 Site and 3 seats. |
| Changing an Organization's plan | Admin only, through the admin API. There is no checkout and no Stripe. |
| Site and seat limits | Enforced when adding a Site or a member. |
| Comparison Report export | Agency only. Matches the new copy. |
| White-label | An on/off flag, a brand color and a logo on the Organization. The default brand color is a green (`#2E9A54`). |
| Monthly re-scan and score-drop alerts | Not built. The only scheduled job is the credit reset, and the backend sends no email. |

## What has to change

1. **Unlimited page credits on paid plans.** Manual scans by members of a Starter or Agency Organization must stop spending credits, as Tracking Scans already do on Agency. Starter Tracking Scans must stop spending credits too. Decide whether a paid member scanning a URL outside their Organization's Sites spends credits or is refused.
2. **Agency limits.** An Agency Organization needs 15 Sites and 5 seats. Today the limits are whatever an admin sets, and the defaults (1 Site, 3 seats) suit neither plan. Set limits from the plan, not by hand.
3. **Starter seats.** The copy does not say how many seats Starter has, while the backend defaults to 3. Decide the number, then either state it or keep it unstated on purpose.
4. **Getting a paid plan.** Any User can create an Organization and get Starter limits without paying. Until there is checkout, either stop free Organization creation or make the Starter limits match Free.
5. **Pro.** Existing `pro` Users need a decision: move them to Starter, to Agency, or keep Pro as a legacy plan. Until then the sidebar shows "Pro plan" as it is.
6. **Monthly re-scan and alerts.** Starter and Agency copy promise monthly re-scans and an email when a score drops. That needs a scheduled re-scan job and email sending. Until both exist, remove the claims from the copy.
7. **Billing.** The Billing screen is not connected to payments. It keeps its Preview badge and must not look as if it takes payments until Stripe (or another provider) is connected.
8. **Credits belong to the User.** If an agency's team should share one allowance, credits would have to move to the Organization. With unlimited credits on paid plans this may not matter, but it decides what Free members of an Organization see.
9. **Points per Fix.** The designs show the points each Fix would add ("+9"). The backend ranks Fixes by impact and ease but does not estimate points. Real Reports show severity instead until the backend can estimate points.
10. **Default white-label color.** Change the default brand color from the retired green before the PDF step.

## Copy that can go live now

- The Free plan line: 20 page credits every month, one credit per page across all five scores, no card required. This matches the app.
- Agency-only Comparison Report export.
- The five scores and their order.
