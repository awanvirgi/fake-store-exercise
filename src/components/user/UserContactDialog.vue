<template>
    <base-modal-dialog :title="fullname" :closeUrl="'/users'" :titleField="'Address'" :dataFields="{
        City: user.address?.city,
        Street: user.address?.street,
        Zipcode: user.address?.zipcode,
        GeoLocation: fullGeoLocation
    }">
        <tr>
            <td>
                <i class="fas fa-phone"></i> Phone
            </td>
            <td>{{ user.phone }}</td>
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
    props: ['user'],
    computed: {
        fullname() {
            return this.user.name?.firstname + ' ' + this.user.name?.lastname
        },
        fullGeoLocation() {
            return this.user.address?.geolocation?.lat + ', ' + this.user.address?.geolocation?.long
        }
    }
}
</script>

<style scoped></style>