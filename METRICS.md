# Product metrics

## North Star metric

**Monthly qualified optimization value discovered (USD)**: the sum of modeled monthly savings across unique reports where the visitor completes a workload and at least one recommendation is reviewed. This ties product value to the reason the user came, while avoiding the misleading incentive to maximize email capture. Deduplicate repeat calculations where possible and label the value as estimated, not realized savings.

## Three input metrics

1. **Visitor-to-completed-report rate:** measures whether the value proposition and input flow are understandable.
2. **Report-to-recommendation-review rate:** measures whether people inspect the options rather than bouncing after seeing a headline number.
3. **Report-to-qualified-lead rate:** measures whether the result attracts teams with meaningful spend and intent; segment by monthly spend band and modeled savings.

## What to instrument first

Capture privacy-conscious events: landing view, intake mode selected, manual line added, AI intake success/failure, inferred fields edited, calculation completed, result viewed, recommendation expanded, public URL copied, email submitted, email delivery success/failure, and call CTA clicked. Attach a pseudonymous report ID, provider mix, task type, spend band, and savings band. Never log raw prompts, API keys, or email addresses in analytics. Record pricing catalog version and date with each report so historic estimates can be explained.

## Direction-change threshold

If fewer than 20% of visitors complete a report after 200 qualified visits, interview users and simplify workload entry before adding features. If more than 50% of users who complete a report say the recommendations are not trustworthy after 15 usability sessions, prioritize transparent evidence, provider-specific eligibility, and benchmark validation over acquisition. If qualified leads remain below 2% after 500 completed reports, reassess whether the tool is attracting the right spend owners or whether the Meterline offer is poorly matched.

Daily active users is not a useful North Star for a tool most teams may use only a few times a year. Report completion, value discovered, trust, and qualified conversion are more appropriate.
