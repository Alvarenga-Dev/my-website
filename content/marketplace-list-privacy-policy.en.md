# Privacy Policy — Lista de Compras

**Effective date:** July 16, 2025  
**Last updated:** November 17, 2026 (app version 6.1.4 and later)

## Introduction

This Privacy Policy explains how the **Lista de Compras** app (also presented as **Marketplace List**) processes personal data, for what purposes, on which legal bases, with whom it is shared, how long it is kept and how you can exercise your rights under the Brazilian General Data Protection Law — **Law No. 13,709/2018 — LGPD**. It supplements the app's [Terms of Use](./termos-de-uso).

The app is designed to process as little data as possible:

- **there is no registration, account or login**, and the app does not directly ask for your name, CPF (Brazilian taxpayer ID), phone number, address or precise location;
- **the lists, pantries and other information you create stay on your device** and are not sent to the app owner;
- receipt reading and voice input are processed **on the device itself**;
- the app's only own server is used **solely to verify Premium subscriptions**.

To work, the app uses third-party services — **Firebase Analytics**, **Firebase Crashlytics**, **Firebase In-App Messaging**, **Google AdMob**, **Google User Messaging Platform SDK — UMP**, **Google Play Billing** and **Google ML Kit / Google Play Services** — which process information according to their own policies. The app owner has no access to the raw, individual-level data collected by these services: access is limited to the dashboards, reports, aggregated metrics and diagnostics provided by the platforms themselves.

When you open the app, you are asked to accept the Terms of Use and this Policy. Please read this document carefully: it describes when, what and why data is processed in each usage situation. When the law requires specific consent for a purpose, it will be requested separately and may be withdrawn.

## Controller and data protection officer

The **Lista de Compras** app is developed and maintained by **Lucas Alvarenga**, who acts as the **controller** of the personal data processed in the context of the app — that is, the person who decides on the purposes and means of that processing.

Lucas Alvarenga is also the **data protection officer** (*encarregado*) and the point of contact for data subjects and for the Brazilian National Data Protection Authority — ANPD.

**Email:** hello@alvarenga.dev

Use this contact for questions about this Policy, to exercise your rights or to raise any concern about how your data is processed.

## Categories, purposes and legal bases of processing

The data processed depends on how you use the app. The situations below show, for each use, which data is processed, why, on which legal basis, whether providing it is mandatory and how long it is kept. The app does not make automated decisions based on this data that produce legal effects or significantly affect you.

### When you create lists, pantries and other records

**Data processed:** names of lists, products, categories and stores; quantity, weight, price and budget; shopping notes and tips; pantries, products in stock, dates and restocking information; display, theme and notification preferences.

**Where it is kept:** **only on your device**. This information is not sent to the app owner or to the verification server.

**Purpose and legal basis:** enabling the features you use — **performance of a contract** (art. 7, V, of the LGPD).

**Provision:** voluntary, but necessary to use the corresponding features.

**Retention:** until you delete the records in the app, clear the app's data or uninstall it.

We recommend not entering sensitive or unnecessary information in free-text fields, such as health data, documents, passwords, confidential financial data or information about third parties.

### When you import a receipt (Beta)

**Data processed:** the image of the receipt, captured by the Google Play Services document scanner, and the text recognized in it by Google ML Kit. Receipts may contain personal data, such as CPF, store name and payment method.

**Where it is kept:** processing takes place **on the device itself**. The image and text of the receipt **are not sent** to the app owner. You review the recognized items, and only the items you confirm are saved to the list.

**Purpose and legal basis:** recognizing products and prices to fill in the list — **performance of a contract** (art. 7, V).

**Provision:** voluntary; the feature is optional.

### When you dictate items by voice

**Data processed:** your speech, only while you use the voice button in the Smart list.

**Where it is kept:** recognition is performed by Android's **on-device** recognition service. The audio **is not recorded or sent** to the app owner.

**Purpose and legal basis:** turning speech into list items — **performance of a contract** (art. 7, V).

**Provision:** voluntary; the feature is optional and depends on the microphone permission.

### When you back up your data

**Data processed:** a file with your lists, history, pantries and preferences, created when you export your data or turn on automatic backup.

**Where it is kept:** in the folder you choose. If it belongs to a cloud storage service (for example, Google Drive), the file will be under the responsibility of that service and its privacy policy. **The app owner has no access to backup files.**

**Purpose and legal basis:** allowing you to save and restore your data — **performance of a contract** (art. 7, V).

**Provision:** voluntary.

**Retention:** the file remains in the chosen location until you delete it.

### When you use the app: usage analytics and diagnostics

**Data processed:** technical device information (model, operating system, language, app version and technical identifiers); information about app installation and launches; screens viewed and usage events; performance, crash, freeze and error information.

**Services involved:**

- **Firebase Analytics** — collection is **disabled by default** and is only enabled after you accept the Terms of Use and this Policy. The app only logs screens and events from a predefined catalog — such as creating and editing lists and items, completing and repeating purchases, using the smart list and receipt import, exporting and importing backups, progress in tutorials and interactions with the Premium offer (for example, the plan chosen and the purchase result). These events **do not include** product names, prices, list names, typed text, images or audio.
- **Firebase Crashlytics** — technical reports on crashes, freezes and errors.
- **Firebase In-App Messaging** — displaying notices, guidance and news within the app, which may use usage events to decide when to show a message.

**Purpose and legal basis:** understanding statistically how the app is used, fixing issues and improving stability, performance and experience — **legitimate interest** (art. 7, IX).

**Provision:** automatic during use. Firebase Analytics events are only sent after acceptance.

**Retention:** according to the periods set by Google/Firebase. The app owner only accesses reports and metrics in the Firebase Console.

### When you use the free plan: ads and consent

**Data processed:** advertising ID (when available and allowed by the device), technical information and ad interaction information, and your consent and privacy choices.

**Services involved:**

- **Google AdMob** — displaying, measuring, frequency capping, fraud prevention and personalized or non-personalized ads, according to your choices and Google's policies.
- **Google User Messaging Platform SDK — UMP** — displaying consent forms and privacy options, allowing you to accept, decline or manage advertising-related choices, when applicable.

**Purpose and legal basis:** keeping the free plan available through ads — **legitimate interest** (art. 7, IX) — and, when required, personalizing ads — **consent** (art. 7, I), which you may withdraw at any time.

**Provision:** automatic on the free plan. Users with an active Premium subscription **do not see ads**.

**Retention:** according to the periods set by Google.

You can also limit ad personalization and reset or delete the advertising ID in your Android settings (usually under **Settings > Google > Ads** or **Privacy > Ads**, depending on the system version) and in your Google account settings.

### When you subscribe to Premium

**Data processed:**

- **on Google Play:** purchase and payment data, processed by Google as the payment processor under its own policy. The app owner **has no access** to card, bank account or other payment method details;
- **on the verification server:** the **purchase token** generated by Google Play, the product identifier, the reason for the verification (purchase, restore or app launch), the subscription status, the plan, the verification and expiration dates, the auto-renewal status, the purchase acknowledgment, the history of status changes and the log of notifications received from Google Play;
- **on the device:** a local copy of the subscription status.

**How it works:** the verification server is a server owned by the app owner, hosted by a cloud infrastructure provider. It checks with Google Play to confirm the subscription status (active, in grace period, canceled, paused, expired, etc.) and tells the app whether Premium is unlocked, the plan and the expiration date. The server also receives notifications from Google Play about renewals, cancellations or refunds and runs periodic checks. The purchase token is stored **encrypted** and identified by an irreversible code (hash). This data **is not associated** with your name, email or other directly identifying data.

**Abuse prevention:** to limit excessive attempts, the connection IP address is converted into an irreversible code before being used. **The IP address is not stored.**

**Purpose and legal basis:** verifying the subscription and unlocking the purchased features — **performance of a contract** (art. 7, V); preventing fraud and abuse and keeping an audit record of subscriptions — **legitimate interest** (art. 7, IX); keeping purchase records, when applicable — **compliance with a legal or regulatory obligation** (art. 7, II).

**Provision:** voluntary, but necessary to purchase and use Premium.

**Retention:**

- subscription verification data: while the subscription exists and for up to **5 years** after it ends, to comply with legal obligations and for the regular exercise of rights;
- attempt-control records: deleted within **1 day**;
- local status on the device: deleted when the app is uninstalled or its data is cleared; it allows offline use for a limited period.

### When you contact us

**Data processed:** your email address, the content of your message and any other information you choose to send — by email or through the app's **Help** screen, which opens your email app.

**Purpose and legal basis:** responding to your request — **legitimate interest** (art. 7, IX) and, for requests about your data, **compliance with a legal obligation** (art. 7, II).

**Provision:** voluntary, but necessary for us to respond.

**Retention:** for as long as necessary to handle the request and, when applicable, until the end of the legal periods related to the matter.

## Processors, sharing and international transfers

The app **does not sell personal data**. For the app to work, some processing is carried out by providers acting under their own policies or on behalf of the app owner. Recipients vary according to the usage situation:

- **using the app:** Google/Firebase (Firebase Analytics, Firebase Crashlytics and Firebase In-App Messaging), for usage analytics, diagnostics and in-app messages;
- **free plan:** Google (Google AdMob and Google User Messaging Platform SDK — UMP), for ads and consent management;
- **Premium subscription:** Google Play, for payment processing, subscription management and status change notifications; and the **cloud infrastructure provider** that hosts the verification server, acting as a processor, solely to store and process the verification data described in this Policy;
- **receipt import:** Google ML Kit / Google Play Services, for scanning and text recognition performed on the device itself;
- **backup:** the storage service you choose, when you choose a cloud folder;
- **contact:** the email provider used to receive and answer messages.

We may also share information with public or judicial authorities when necessary to comply with a legal obligation or court order, or to protect the rights of the app owner, users or third parties.

**International transfers:** Google/Firebase services, Google Play and the infrastructure provider may store or process data on servers located outside Brazil. In these cases, the transfer takes place under the cases provided for in art. 33 of the LGPD, with providers that adopt contractual mechanisms and security and data protection measures.

## Security

We adopt reasonable technical and administrative measures to protect data against unauthorized access, loss, alteration or improper disclosure, appropriate to the size and nature of the app:

- collection limited to what is necessary and on-device processing whenever possible;
- communication with the verification server over an encrypted connection (HTTPS);
- purchase tokens stored encrypted, IP addresses converted into an irreversible code and access to subscription data restricted to the verification service itself;
- restricted access to the dashboards of the platforms used;
- periodic review of integrations and updates to the app and its dependencies;
- monitoring of crashes, errors and stability issues.

Payment data is processed exclusively by Google Play. Third-party links or ads lead to services with their own practices, which we recommend reviewing before providing any data.

No system is completely immune to risk. If a security incident occurs that may pose a relevant risk or harm to data subjects, we will take the appropriate assessment and mitigation measures and notify the affected data subjects and the ANPD, when required by law. We recommend keeping your device up to date and installing the app only from trusted sources.

## Your rights

Under art. 18 of the LGPD, you may request:

- confirmation that your data is being processed and access to it;
- correction of incomplete, inaccurate or outdated data;
- anonymization, blocking or deletion of unnecessary or excessive data or data processed in breach of the LGPD;
- data portability, according to applicable regulations;
- deletion of data processed based on consent;
- information about the entities with which your data is shared and about the possibility of not giving consent and its consequences;
- withdrawal of consent, without affecting processing carried out before it;
- objection to processing carried out in breach of the LGPD;
- review of decisions made solely on the basis of automated processing, when applicable.

To exercise your rights, email **hello@alvarenga.dev**. We may ask for minimal information to confirm your identity and handle the request securely. Since the app does not use an account or login, for requests about subscription data you may need to provide the **Google Play order ID** (sent by Google by email after the purchase) so that the corresponding record can be located.

Data that stays only on your device can be viewed, corrected and deleted by you directly in the app. Some data is processed directly by third-party services, such as Google/Firebase and Google Play; in these cases, fully handling your request may also depend on those services' tools and channels.

If you believe your data is being processed improperly, please contact us. You also have the right to file a petition with the Brazilian **National Data Protection Authority — ANPD**.

## Device permissions and SDKs

The app does not use browser cookies. Instead, it uses the third-party SDKs described in this Policy, which may use technical and advertising identifiers, and requests only the permissions needed for specific features:

- **Microphone:** requested only when you choose to dictate items by voice. Recognition takes place on the device, and the audio is not stored or sent.
- **Notifications:** used for app notices, pantry restocking alerts and backup reminders.
- **Access to folders you choose:** used only to save and restore backups in the selected folder.
- **Document capture:** performed by the Google Play Services scanner when importing a receipt; the app does not directly request the camera permission.

You can revoke permissions at any time in your Android settings; features that depend on them will stop working.

## Children and adolescents

The app is not directed at children or adolescents and does not knowingly request personal data from minors. If improper processing of such data is identified, we will take appropriate measures in accordance with the LGPD and the best interests of the child and adolescent. Parents or guardians can contact us at the email in this Policy.

## Validity and changes to this Policy

This Policy reflects how the app works from version 6.1.4 onward. It will be reviewed whenever new features, third-party services, permissions or forms of data processing are added, and the "Last updated" date will be changed.

Relevant changes will be communicated in the app itself, on this page or in the app store and, when necessary, a new acceptance will be requested when the app is opened.

## Contact

**Lucas Alvarenga** — controller and data protection officer  
**Email:** hello@alvarenga.dev  
**Website:** alvarenga.dev

You can also reach us through the app's **Help** screen.

This is a translation of the original Portuguese version.
