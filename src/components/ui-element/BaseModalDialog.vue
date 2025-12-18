<template>
    <div class="modal">
        <div class="dialog">
            <header>
                <h1>{{ title }}</h1>
                <button type="button" @click="closeDialog">
                    <i class="fas fa-times"></i>
                </button>
            </header>
            <table>
                <tbody>
                    <slot></slot>
                </tbody>
            </table>
            <fieldset>
                <legend>{{titleField}}</legend>
                <table>
                    <tbody>
                        <tr v-for="(value,propertyName) in dataFields" :key="propertyName">
                            <td>{{propertyName}}</td>
                            <td>{{value}}</td>
                        </tr>
                    </tbody>
                </table>
            </fieldset>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        title: String,
        closeUrl: String,
        titleField:String,
        dataFields:Object,
    },
    methods: {
        closeDialog() {
            this.$router.push(this.closeUrl)
        }
    },
}
</script>

<style scoped>
.modal {
    background-color: rgba(0, 0, 0, 0.6);
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.dialog {
    background-color: white;
    padding: 30px;
    border-radius: 8px;
    min-width: 350px;
}

.dialog header {
    display: flex;
    justify-content: space-between;
    align-items: start;
    margin-bottom: 20px;
}

.dialog button {
    padding: 0;
    border: none;
    cursor: pointer;
    font-size: 23px;
    background-color: transparent;
    color: #e74c3c;
}

.dialog h1 {
    margin: 0;
    text-transform: capitalize;
    font-size: 20px;
}

.dialog :deep(td) {
    padding-bottom: 10px;
}

.dialog :deep(td:first-child) {
    padding-right: 20px;
    color: #686de0;
}
</style>