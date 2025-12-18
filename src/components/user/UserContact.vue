<template>
    <base-modal-dialog v-if="!loading" :title="getFullname()" :closeUrl="'/users'" :titleField="'Address'"
        :dataFields="{
            City: user.address?.city,
            Street: user.address?.street,
            Zipcode: user.address?.zipcode,
            GeoLocation: getFullGeoLocation()
        }">
        <tr>
            <td>
                <i class="fas fa-phone"></i> Phone
            </td>
            <td>{{user.phone}}</td>
        </tr>
        <tr>
            <td>
                <i class="fas fa-envelope"></i> Email
            </td>
            <td>{{ user.email }}</td>
        </tr>
    </base-modal-dialog>
</template>

<script>
export default {
    data() {
        return {
            user: {},
            loading: false
        }
    },
    props: {
        userId: String,
    },
    methods: {
        getFullname() {
            return this.user.name?.firstname + ' ' + this.user.name?.lastname
        },
        getFullGeoLocation() {
            return this.user.address?.geolocation?.lat + ', ' + this.user.address?.geolocation?.long
        },
        closeDialog() {
            this.$router.push('/users')
        }
    },
    async beforeMount() {
        this.loading = true
        try {
            const response = await fetch(`https://fakestoreapi.com/users/${this.userId}`);
            this.user = await response.json()
        } finally {
            this.loading = false
        }

    },

}
</script>

<style scoped></style>