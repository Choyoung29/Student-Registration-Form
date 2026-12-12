# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

សំណួរ និងចម្លើយ
១.​ formRef.current.reset() មិនប៉ះពាល់ React Stateដោយសារតែ​ formRef.current.reset() ប្រើសម្រាប់ Reset តម្លៃរបស់ HTML Form នៅក្នុង DOM ផ្ទាល់ មិនមែនសម្រាប់កែប្រែ React State ទេ។ ក្នុង Part B យើងប្រើ Uncontrolled Inputs ដែល DOM ជាអ្នករក្សាទុកតម្លៃរបស់ Input។ ដូច្នេះ ពេលហៅ reset() វានឹងសម្អាត Input ទៅតម្លៃដើម ប៉ុន្តែមិនធ្វើឱ្យ React State ផ្លាស់ប្តូរទេ។

២. បានជាមិនត្រូវអាន ref.current ក្នុងពេល Renderដោយសារតែ ref.current ត្រូវបានប្រើសម្រាប់រក្សាទុកតម្លៃ ឬយោងទៅកាន់ DOM Element ហើយការផ្លាស់ប្ដូរតម្លៃរបស់វាមិនធ្វើឱ្យ Component re-render ឡើយ។ ប្រសិនបើយើងអាន ref.current ក្នុងពេល Render នោះយើងអាចទទួលបានតម្លៃចាស់ ឬតម្លៃដែលមិនទាន់ត្រូវបានធ្វើបច្ចុប្បន្នភាព ហើយអាចធ្វើឱ្យការបង្ហាញទិន្នន័យមិនត្រឹមត្រូវ។

៣. ប្រសិនបើយើងដាក់ value ទៅលើ Input ដោយគ្មាន onChange នោះ Input នឹងក្លាយជា Read-only Input មានន័យថា អ្នកប្រើប្រាស់មិនអាចវាយបញ្ចូល ឬកែប្រែតម្លៃរបស់វាបានទេ។