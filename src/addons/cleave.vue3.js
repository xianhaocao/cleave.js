'use strict';

(function (root, factory) {
    if (typeof define === 'function' && define.amd) {
        define(['cleave.js'], factory);
    } else if (typeof exports === 'object') {
        module.exports = factory(require('cleave.js'));
    } else {
        root.CleaveVue3Directive = factory(root.Cleave);
    }
}(this, function (Cleave) {
    return {
        install: function (app, options) {
            app.directive('cleave', {
                mounted: function (el, binding) {
                    if (el.tagName.toLowerCase() !== 'input') {
                        console.error('Cleave.js can only be applied to input elements');
                        return;
                    }

                    el.cleave = new Cleave(el, binding.value || {});

                    // 处理事件
                    if (binding.value && binding.value.onInit) {
                        binding.value.onInit(el.cleave);
                    }

                    if (binding.value && binding.value.onChange) {
                        el.addEventListener('input', function () {
                            binding.value.onChange(el.cleave.getFormattedValue(), el.cleave.getRawValue());
                        });
                    }

                    if (binding.value && binding.value.onFocus) {
                        el.addEventListener('focus', function () {
                            binding.value.onFocus(el.cleave.getFormattedValue(), el.cleave.getRawValue());
                        });
                    }

                    if (binding.value && binding.value.onBlur) {
                        el.addEventListener('blur', function () {
                            binding.value.onBlur(el.cleave.getFormattedValue(), el.cleave.getRawValue());
                        });
                    }

                    if (binding.value && binding.value.onKeyDown) {
                        el.addEventListener('keydown', function (e) {
                            binding.value.onKeyDown(e, el.cleave.getFormattedValue(), el.cleave.getRawValue());
                        });
                    }
                },
                updated: function (el, binding) {
                    // 当v-model更新时，更新Cleave实例
                    if (el.value !== el.cleave.getRawValue()) {
                        el.cleave.setRawValue(el.value);
                    }

                    // 当选项更新时，重新创建Cleave实例
                    if (JSON.stringify(binding.value) !== JSON.stringify(binding.oldValue)) {
                        el.cleave.destroy();
                        el.cleave = new Cleave(el, binding.value || {});
                    }
                },
                unmounted: function (el) {
                    if (el.cleave) {
                        el.cleave.destroy();
                        el.cleave = null;
                    }
                }
            });
        }
    };
}));