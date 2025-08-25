$(document).ready(function () {
  $("#loadData").click(function () {
    $.ajax({
      url: "data.json",
      method: "GET",
      dataType: "json",
      success: function (data) {
        let html = "<ul>";
        $.each(data, function ( index, user) {
          html += `<li>${user.nama} - Usia: ${user.usia} - Kota: ${user.kota}</li>`;
        });
        html += "</ul>";
        $("#output").html(html);
      },
      error: function () {
        $("#output").html("<p>Gagal memuat data.</p>");
      }
    });
  });
});
