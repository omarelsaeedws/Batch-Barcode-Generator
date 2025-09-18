function generateBarcodes() {
    const start = parseInt(document.getElementById("startValue").value);
    const end = parseInt(document.getElementById("endValue").value);

    if (isNaN(start) || isNaN(end) || start > end) {
      alert("من فضلك أدخل نطاق أرقام صحيح.");
      return;
    }

    for (let value = start; value <= end; value++) {
      createBarcodeOnImage(value);
    }
  }

  function createBarcodeOnImage(value) {
    const canvas = document.getElementById("finalCanvas");
    const ctx = canvas.getContext("2d");

    const img = new Image();
    img.src = "./image/templete.jpg"; // صورة  لازم تبقى في نفس المجلد
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;

      // رسم الصورة
      ctx.drawImage(img, 0, 0);

      // إنشاء باركود مؤقت
      const barcodeCanvas = document.createElement("canvas");
      JsBarcode(barcodeCanvas, value.toString(), {
        format: "CODE128",
        lineColor: "#000",
        background: "#fff",
        width: 6,
        height: 100,
        displayValue: true
      });

      // تحديد مكان الباركود (الجزء الأبيض تحت)
      const x = canvas.width / 2 - barcodeCanvas.width / 2;
      const y = canvas.height - 300;

      ctx.drawImage(barcodeCanvas, x, y);

      // تنزيل الصورة باسم مختلف
      const link = document.createElement("a");
      link.download = `barcode_${value}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    };

  }
