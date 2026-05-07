<template>
    <div class="ad-details-container">
        <h1>جزئیات تبلیغ</h1>

        <div class="ad-section">
            <h2><i class="icon icon-file-type"></i> نوع ورود فایل</h2>
            <p>خودکار (با API)</p>
        </div>

        <div class="ad-section">
            <h2><i class="icon icon-student"></i> اطلاعات کلی هدف تبلیغ</h2>
            <div class="student-info">
                <div class="info-item">
                    <strong>شهر محل دوره:</strong>
                    <span>تهران</span>
                </div>
                <div class="info-item">
                    <strong>مرکز محل دوره:</strong>
                    <span>مرکز ولیعصر</span>
                </div>
                <div class="info-item">
                    <strong>بازه سنی:</strong>
                    <span>18-25 سال</span>
                </div>
                <div class="info-item">
                    <strong>جنسیت:</strong>
                    <span>خانم و آقا</span>
                </div>
                <div class="info-item">
                    <strong>آخرین دوره:</strong>
                    <span> زبان انگلیسی سطح C </span>
                </div>
            </div>
        </div>

        <!-- بخش جدید: لیست دانشجویان -->
        <div class="ad-section">
            <h2><i class="icon icon-list"></i> دانشجویان مشمول این تبلیغ</h2>
            <div class="student-list-table">
                <table>
                    <thead>
                        <tr>
                            <th>نام دانشجو</th>
                            <th>بازه سنی</th>
                            <th>جنسیت</th>
                            <th>شهر</th>
                            <th>مرکز</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>علی احمدی</td>
                            <td>20-24</td>
                            <td>آقا</td>
                            <td>تهران</td>
                            <td>مرکز ولیعصر</td>
                        </tr>
                        <tr>
                            <td>مریم رضایی</td>
                            <td>18-22</td>
                            <td>خانم</td>
                            <td>تهران</td>
                            <td>مرکز ولیعصر</td>
                        </tr>
                         <tr>
                            <td>رضا کریمی</td>
                            <td>22-25</td>
                            <td>آقا</td>
                            <td>تهران</td>
                            <td>مرکز ولیعصر</td>
                        </tr>
                        <!-- می‌توانید ردیف‌های بیشتری اضافه کنید -->
                    </tbody>
                </table>
            </div>
        </div>

        <div class="ad-section">
            <h2><i class="icon icon-message"></i> متن پیام تبلیغ</h2>
            <p class="ad-message-text">
                این متن پیام تبلیغاتی شماست. در این قسمت می‌توانید توضیحات کامل مربوط به دوره یا تبلیغ خود را بنویسید.
                هدف این تبلیغ جذب دانشجویان علاقه‌مند به دوره‌های آموزشی در بازه سنی و جنسیتی مشخص در شهرهای تعیین شده است.
                اطلاعات بیشتر را می‌توانید در بخش جزئیات دانشجو مشاهده کنید.
            </p>
        </div>

        <div class="ad-section">
            <h2><i class="icon icon-clock"></i> زمان ارسال</h2>
            <p>1403/01/25 - 10:30</p>
        </div>

        <div class="ad-actions">
            <router-link to="/ads"><a href="#" class="btn btn-back"><i class="icon icon-arrow-left"></i> بازگشت به لیست تبلیغات</a></router-link>
        </div>
    </div>
</template>


<script></script>

<style>
/* تعریف آیکون‌ها */
.icon {
    font-family: 'Arial', sans-serif;
    font-style: normal;
    margin-left: 10px;
    font-size: 1.2em;
    color: rgb(91, 48, 221); /* رنگ اصلی بنفش */
}
.icon-file-type::before { content: "📄"; }
.icon-student::before { content: "🧑‍🎓"; }
.icon-list::before { content: "📋"; } /* آیکون جدید برای لیست */
.icon-message::before { content: "✉️"; }
.icon-clock::before { content: "⏰"; }
.icon-arrow-left::before { content: "◀"; }

/* تم اصلی رنگ بنفش */
:root {
    --primary-color: rgb(91, 48, 221);
    --secondary-color: rgb(120, 100, 235); /* طیف روشن‌تر بنفش */
    --text-color: #333;
    --light-text-color: #555;
    --background-color: #f4f7f9;
    --card-background: #ffffff;
    --hover-color: rgb(70, 30, 180); /* بنفش تیره‌تر برای هاور */
    --table-header-bg: rgba(91, 48, 221, 0.1); /* پس‌زمینه هدر جدول */
}

body {
    font-family: 'Vazir', 'Tahoma', sans-serif;
    background-color: var(--background-color);
    margin: 0;
    padding: 20px;
    color: var(--text-color);
    line-height: 1.6;
}

.ad-details-container {
    max-width: 900px; /* کمی عریض‌تر برای جا دادن جدول */
    margin: 30px auto;
    background-color: var(--card-background);
    padding: 30px;
    border-radius: 10px;
    box-shadow: 0 4px 15px rgba(91, 48, 221, 0.2); /* سایه با رنگ بنفش */
}

h1 {
    text-align: center;
    color: var(--primary-color);
    margin-bottom: 30px;
    font-size: 2.2em;
    border-bottom: 2px solid var(--primary-color);
    padding-bottom: 10px;
}

.ad-section {
    margin-bottom: 25px;
    padding-bottom: 15px;
    border-bottom: 1px dashed #e0e0e0;
}

.ad-section:last-child {
    border-bottom: none;
    margin-bottom: 0;
}

.ad-section h2 {
    color: var(--primary-color);
    display: flex;
    align-items: center;
    font-size: 1.5em;
    margin-bottom: 15px;
}

.ad-section p, .ad-section strong {
    font-size: 1.1em;
    margin-left: 5px;
}

.ad-section strong {
    color: var(--light-text-color);
}

.student-info {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 15px;
    margin-top: 10px;
}

.info-item {
    background-color: #f9f9f9;
    padding: 12px 15px;
    border-radius: 5px;
    border-right: 4px solid var(--primary-color);
}

.info-item strong {
    display: block;
    margin-bottom: 5px;
    color: var(--text-color);
}

/* استایل برای متن پیام تبلیغ */
.ad-message-text {
    margin-top: 10px;
    color: var(--light-text-color);
    background-color: rgba(91, 48, 221, 0.08); /* پس‌زمینه روشن بنفش */
    padding: 15px;
    border-radius: 8px;
    border-right: 5px solid var(--primary-color);
}

/* استایل برای جدول لیست دانشجویان */
.student-list-table {
    width: 100%;
    margin-top: 10px;
    overflow-x: auto; /* برای نمایش بهتر در صفحات کوچک */
}

.student-list-table table {
    width: 100%;
    border-collapse: collapse; /* حذف فاصله بین سلول‌ها */
}

.student-list-table th, .student-list-table td {
    padding: 12px 15px;
    text-align: right; /* راست‌چین شدن متن */
    border: 1px solid #eee;
}

.student-list-table thead {
    background-color: var(--table-header-bg);
}

.student-list-table th {
    font-weight: bold;
    color: var(--primary-color);
}

.student-list-table tbody tr:nth-child(even) {
    background-color: #f9f9f9; /* رنگ‌بندی سطرها (Zebra striping) */
}

.student-list-table tbody tr:hover {
    background-color: var(--secondary-color); /* تغییر رنگ در هاور */
    color: white;
}

/* دکمه بازگشت */
.ad-actions {
    text-align: center;
    margin-top: 30px;
}

.btn {
    display: inline-flex;
    align-items: center;
    padding: 10px 20px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 1em;
    text-decoration: none;
    transition: background-color 0.3s ease;
}

.btn-back {
    background-color: var(--primary-color);
    color: white;
}

.btn-back:hover {
    background-color: var(--hover-color);
}

.btn-back .icon-arrow-left {
    margin-left: 8px;
}

/* واکنش‌گرایی */
@media (max-width: 768px) {
    .ad-details-container {
        margin: 15px;
        padding: 20px;
    }
    h1 {
        font-size: 1.8em;
    }
    .ad-section h2 {
        font-size: 1.3em;
    }
    .student-info {
        grid-template-columns: 1fr;
    }
    .student-list-table th, .student-list-table td {
        padding: 8px 10px; /* کوچک کردن padding در موبایل */
        font-size: 0.95em;
    }
}

@media (max-width: 480px) {
    body {
        padding: 10px;
    }
    .ad-details-container {
        padding: 15px;
    }
    h1 {
        font-size: 1.5em;
    }
    .btn {
        padding: 8px 15px;
        font-size: 0.9em;
    }
}
</style>