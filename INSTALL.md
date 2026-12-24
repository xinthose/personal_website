# Xinthose Installation

## Install the existing site and Firebase Functions

Use Node.js 26 for both projects. Put the [Telerik license key](https://www.telerik.com/account/your-licenses/license-keys) in `telerik-license.txt` at the repository root. The site activates it during installation.

Run these commands from the repository root.

```sh
npm ci
npm --prefix functions ci
```

## Create App (client directory)

- `ng new personal-website --style=scss --routing=true`

### Install Packages

- `npm i -g @angular/cli`
- `@angular/core @angular/forms @angular/http @angular/forms @angular/localize terser typescript rxjs express compression ngx-clipboard ngx-animate @ungap/url-search-params bootstrap`
- Progress
  - download `telerik-license.txt` from <https://www.telerik.com/account/your-licenses/license-keys> and put it in the top level of this repository, then run the command `npx kendo-ui-license activate`
  - `npm i @progress/kendo-theme-material @progress/kendo-angular-common`
  - `ng add @progress/kendo-angular-buttons`
  - `ng add @progress/kendo-angular-dropdowns`
  - `ng add @progress/kendo-data-query`
  - `ng add @progress/kendo-angular-inputs`
  - `ng add @progress/kendo-angular-navigation`
- `ng add @fortawesome/angular-fontawesome`
  - choose free icons

### Create Components

- `ng g c home`
- `ng g c bible`
- `ng g c about`
- `ng g c page-not-found`

### Services

- `ng g service bible`

## How to develop locally

- `ng serve`

## How to Update Repository Packages

Check both projects with `npm outdated` and `npm --prefix functions outdated`. Keep TypeScript on 6.0.x while using [Angular 22](https://angular.dev/reference/versions) and typescript-eslint 8.77. Update each lockfile with its matching manifest.

Run the following checks after updating.

```sh
npm run lint
npm run build
npm test -- --watch=false --browsers=ChromeHeadless
npm --prefix functions run lint
npm --prefix functions run build
```

## Hosting Website with Firebase

- `npm install -g firebase-tools`
- `firebase login`
- `firebase init`
  - select "App Hosting"
- enable Service Usage API when you get an error, run `firebase init` again
- `firebase apphosting:secrets:set TELERIK_LICENSE`
- copy and paste the contents of `telerik-license.txt` when prompted (may take 20 seconds)

## Firebase Cloud Functions

- `npm install -g firebase-tools`
- `firebase login`
- `firebase init`
  - select "Cloud Functions"
- `firebase deploy --only functions`

## References

- Bible in JSON: <https://github.com/thiagobodruk/bible>
- API.Bible: <https://docs.api.bible/docs>
