<template>
    <div id="SetAdPage">
        <Input/>
        <Filters/>
        <Message/>
        <SetTime/>
    </div>
</template>

<script>

import Input from './Input'
import Filters from './Filters';
import Message from './Message';
import SetTime from './SetTime';



    export default {
        name:'SetAdPage',
        components : {
            Input,
            Filters,
            Message,
            SetTime,
        },
        props:{
            adInfo:{
                fileInfo:Boolean,
                cityInfo:String,
                courseCityInfo:String,
                firstAgeRangeInfo:Number,
                lastAgeRangeInfo:Number,
                sexInfo:String,
                finishedCoursesInfo:Object,
                lastCourseInfo:String,
                lastTimeSending:Date,
            }
        }
    }
</script>


<style></style>