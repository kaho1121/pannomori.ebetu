$(function(){

    let answers = [];
  
    $(".btn").on("click", function(e){
        const value = $(this).data("value");
        if (value) answers.push(value);
  
        if (!$(this).hasClass("end")) {
            $(this).closest("div").hide();
            const next = $(this).attr("href");
            $(next).fadeIn("slow");
        }
    });
  
    $(".end").on("click", function(e){
        const value = $(this).data("value");
        if (value) answers.push(value);
  
        // AとBの数を数える
        const countA = answers.filter(v => v === "a").length;
        const countB = answers.length - countA;
  
        let resultId = "";
  
        // Aの割合
        const ratio = countA / answers.length;
  
        if (ratio === 1) resultId = "answer_01";              // 完全A
        else if (ratio >= 0.85) resultId = "answer_02";
        else if (ratio >= 0.75) resultId = "answer_03";
        else if (ratio >= 0.65) resultId = "answer_04";
        else if (ratio >= 0.55) resultId = "answer_05";        // 中間A寄り
        else if (ratio >= 0.45) resultId = "answer_06";        // 中間B寄り
        else if (ratio >= 0.35) resultId = "answer_07";
        else if (ratio >= 0.25) resultId = "answer_08";
        else if (ratio >= 0.15) resultId = "answer_09";
        else if (ratio > 0)    resultId = "answer_10";
        else if (countA === 0) resultId = "answer_12";         // 完全B
        else resultId = "answer_11";
  
        // 表示切り替え
        $(".chooose_box").hide();
        $("#" + resultId).fadeIn("slow");
    });
    document.getElementById("navbtn").onclick = function(){
      document.querySelector('html').classList.toggle('open');
    }
   
  });