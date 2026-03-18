$(document).ready(function() {

    $("#btninfo").click(function() {

        $(".titulo_danger").hide();
        $(".titulo_info").show();
         
        Swal.fire({
            title: "Botao info clicado",
            text: "Titulo danger foi escondido",
            icon: "secess"
         });



    });
    
    $("#btndanger").click(function() {

        $(".titulo_info").hide();
        $(".titulo_danger").show();
         
        Swal.fire({
            title: "Botao danger clicado",
            text: "Titulo info foi escondido",
            icon: "secess"
         });



    });






});




