# Vue.js Directive Usage

Cleave.js now provides official Vue 2 and Vue 3 directives for easy integration.

## Vue 2

### Installation

First install the package:

```bash
npm install --save cleave.js
```

### Usage

Import and use the directive in your main.js:

```js
import Vue from 'vue'
import CleaveVue2Directive from 'cleave.js/dist/addons/cleave.vue2.js'

// Optional: Import phone country addon if you need phone formatting
import CleavePhoneUS from 'cleave.js/dist/addons/cleave-phone.us.js'

Vue.use(CleaveVue2Directive)
```

Then in your template:

```html
<template>
  <div>
    <!-- Credit card formatting -->
    <input
      v-model="creditCardNumber"
      v-cleave="{ creditCard: true }"
      placeholder="Enter credit card number"
    />

    <!-- Date formatting -->
    <input
      v-model="expiryDate"
      v-cleave="{ date: true, datePattern: ['m', 'y'] }"
      placeholder="MM/YY"
    />

    <!-- Numeral formatting -->
    <input
      v-model="price"
      v-cleave="{ numeral: true, numeralThousandsGroupStyle: 'thousand' }"
      placeholder="Price"
    />

    ### Phone Formatting {#phone-formatting}
    <input
      v-model="phoneNumber"
      v-cleave="{ phone: true, phoneRegionCode: 'US' }"
      placeholder="Phone number"
    />
  </div>
</template>

<script>
export default {
  data() {
    return {
      creditCardNumber: '',
      expiryDate: '',
      price: '',
      phoneNumber: ''
    }
  }
}
</script>
```

## Vue 3

### Installation

First install the package:

```bash
npm install --save cleave.js
```

### Usage

Import and use the directive in your main.js:

```js
import { createApp } from 'vue'
import CleaveVue3Directive from 'cleave.js/dist/addons/cleave.vue3.js'

// Optional: Import phone country addon if you need phone formatting
import CleavePhoneUS from 'cleave.js/dist/addons/cleave-phone.us.js'

const app = createApp(App)
app.use(CleaveVue3Directive)
app.mount('#app')
```

Then in your template:

```html
<template>
  <div>
    <!-- Credit card formatting -->
    <input
      v-model="creditCardNumber"
      v-cleave="{ creditCard: true }"
      placeholder="Enter credit card number"
    />

    <!-- Date formatting -->
    <input
      v-model="expiryDate"
      v-cleave="{ date: true, datePattern: ['m', 'y'] }"
      placeholder="MM/YY"
    />

    <!-- Numeral formatting -->
    <input
      v-model="price"
      v-cleave="{ numeral: true, numeralThousandsGroupStyle: 'thousand' }"
      placeholder="Price"
    />

    ### Phone Formatting {#phone-formatting}
    <input
      v-model="phoneNumber"
      v-cleave="{ phone: true, phoneRegionCode: 'US' }"
      placeholder="Phone number"
    />
  </div>
</template>

<script>
export default {
  data() {
    return {
      creditCardNumber: '',
      expiryDate: '',
      price: '',
      phoneNumber: ''
    }
  }
}
</script>
```

## Advanced Usage

### Custom Options {#custom-options}

You can pass any Cleave.js options to the `v-cleave` directive:

```html
<input
  v-model="customValue"
  v-cleave="{
    blocks: [3, 3, 3, 4],
    delimiters: [' ', ' ', ' '],
    prefix: 'ID'
  }"
  placeholder="ID: 123 456 789 0123"
/>
```

### Events {#events}

You can listen to Cleave.js events:

```html
<input
  v-model="creditCardNumber"
  v-cleave="{
    creditCard: true,
    onCreditCardTypeChanged: (type) => { console.log('Card type:', type) }
  }"
  placeholder="Enter credit card number"
/>
```

### Accessing Cleave Instance {#accessing-cleave-instance}

You can access the Cleave instance using a ref:

```html
<input
  ref="creditCardInput"
  v-model="creditCardNumber"
  v-cleave="{ creditCard: true }"
  placeholder="Enter credit card number"
/>
```

```js
// In your component
methods: {
  getRawValue() {
    const cleaveInstance = this.$refs.creditCardInput.cleave
    console.log('Raw value:', cleaveInstance.getRawValue())
  }
}
```

## Demo

Check out the [Vue 3 demo](https://codesandbox.io/s/cleave-js-vue-3-demo) to see the directive in action.
