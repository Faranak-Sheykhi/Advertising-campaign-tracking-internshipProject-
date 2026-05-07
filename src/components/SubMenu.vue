<template>
<div id="SubMenu" dir="rtl"  class="submenu" :class="{ visible: isVisible }">
    <div id="sub-menu">
            <ul>
                <li><a href="#"> دانشجو جدید</a></li>
                <div class="horizontal-line"></div>
                <li><a href="#">اطلاعات دانشجویان</a></li>
                <div class="horizontal-line"></div>
                <router-link to="/ads"><li><a>ارسال تبلیغات</a></li></router-link>
            </ul>
        </div>
</div>
</template>

<script>
export default {
  name: 'SubMenu',
  props: {
    isVisible: {
       type: Boolean,
       required: true, 
     },
  },
};

</script>

<style>

#sub-menu{
    width: 235px;
    height: 130px;
    box-shadow: 3px 3px 17px rgb(70,14,230,55%);
    border: 1px rgb(108, 70, 228) solid;
    border-top: none;
    background-color: white;
    display: flex;
    flex-direction: column;
    align-items:right;
    border-bottom-left-radius: 5px;
    border-bottom-right-radius: 5px;
    position: absolute;
    left: 500px;
    top: 98px;
    z-index:60;
    text-decoration: none;
    font-weight:bold;
    text-align: right;
    padding-bottom:10px;
}

#sub-menu ul{
    margin: 0;
}

#sub-menu ul li{
    margin:10px 0;
}

#sub-menu ul li a {
    text-decoration: none;
}

.horizontal-line{
    width: 176px;
    height: 1px;
    background-color: rgba(108,70,224,58%);
}

.submenu{
    display:none;
    posision:absolute
}

.submenu.visible{
    display:block;
}

</style>