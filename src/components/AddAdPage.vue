<template>
    <div id="AddAdPage">
        <AddingAd/>
        <RecentAd/>
    </div>
</template>

<script>

import AddingAd from './AddingAd';
import RecentAd from './RecentAd';

    export default{
        name:'AddAdPage',
        components : {
            AddingAd,
            RecentAd,
        },      
        data() {
            return {
                
            };
        } 

    }
</script>


<style></style>