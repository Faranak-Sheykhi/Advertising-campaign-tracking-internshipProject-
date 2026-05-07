<template>
    <div id="Footer">
        <footer id="page1-footer">
            <div id="footer">
                <img src="../assets/images/copyRight.svg" alt="" style="margin-left: 5px;">
                <p dir="rtl">تمامی حقوق این سایت متعلق به جهاد دانشگاهی است.</p>
            </div>
        </footer>
    </div>
</template>


<script>
export default {
  name: 'Footer',
  props: {
  },
};
</script>


<style>
    #footer{
   width: 100%;
   display: flex;
   background-color: rgba(70,23,216,80%);
   color: white;
   height: 58px;
   align-items: center;
   justify-content: center;
}


</style>