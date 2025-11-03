## Introduction

This Next.js app was generated from AI and, from the first,
it successfully demonstrated viability as a replacement for
the current MyHownd (legacy) website which currently consists of:

 1. WordPress. This handles the initial landing page, where a user is asked to supply a zip code or select a city.
 2. Ember.js. This handles a filtered display of offers in a grid.
 3. Nuxt.js. This handles the rendering of a single campaign, selected from #2 above.

In other words, this Next.js app is an implementation that handles all three of the above duties. This includes having essentially
the same "user flow", even if that isn't the best UX experience.

## What Now?

There is a fork in the road.  There are two initiatives, one for Hownd and one for FamCentral:

 * Hownd: Produce a rebranded/reskinned version of the MyHownd website and mobile app, while minimizing or forbidding any additional code-related value-ads.
 * FamCentral: Bootstrap a marketing ecosystem in stages. A website and mobile app would be created immediately, which attempt to capture the following functionalities:
   * Coupons are collected and aggregated from Hownd and 3rd party platforms, particularly accessdevelopment.com, and offered through the frontend apps.
   * The frontend apps allow purchasing/collecting of coupons, but
   also support redemptions of same (note: the legacy MyHownd mobile app is capable of redeeming Hownd offers).

There are two immediate problems associated with the FamCentral initiative:
 * It isn't clear if the Hownd "locbox/FetRev" backend properly supports 3rd party "deals and redemptions" integrations (mostly the answer is "no").  Yet FamCentral would indeed need that capability because:
   * Redemptions require a JWT/bearer token of a user.
   * Obtaining a user JWT/bearer requires creating a Hownd user, and logging in as that user.
 * The FamCentral ecosystem is not supposed to be using the Hownd CRM.  In other words, FamCental should not be creating users or logging in users into Hownd.

 > NOTE: Even with a working integration between the FamCentral frontend, and the Hownd backend, there are open questions about how purchase distributions are handled. Examples possibilities:
 > * FamCentral receives no (direct) portion of a purchased "buy now". 
 > * FamCentral creates a markup on any Hownd deal, so that FamCentral gets its own "cut" of a Hownd coupon sold.
 > 
 > This is a smaller issue, but worth pointing out.

Furthermore, there are two LOE unknowns regarding a FamCentral integration with the Hownd backend:
 * How long will it take to establish exactly what is needed from the Hownd backend to support purchases and redemptions, and if changes are needed to the Hownd backend (almost assuredly changes are needed)?  And...
 * How long will it take for the Hownd changes to be made, and subsequently deployed to production.

A consequence of this, for the sake of speed to market for FamCentral, is to postpone the Hownd integration and instead go full speed ahead with accessdevelopment.com (and other 3rd party deals platforms).  Yet if that happens, this means that the alternate effort - rebranding the MyHownd mobile app - is perhaps not receiving full attention. Accordingly there is another fork in the road:
 * Simply rebrand the existing MyHownd flutter app. It already has a working integration with the Hownd backend.
 * Re-create the MyHownd mobile app (with either Flutter or Expo), with the extra
   effort of extracting the API "flow" logic from the former Flutter app.

Regardess of which of the prior two choices are made, neither benefit the FamCentral initiative, which has no use for a rebranded MyHownd mobile app. 

And finally, regardless of strategy, there is the issue of Hownd having not provided any rebranding material.

 
