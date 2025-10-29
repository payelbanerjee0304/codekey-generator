let insert = document.querySelector("#insert");
window.addEventListener("keydown", (e) => {
  // console.log(e.key);
  // console.log(e.keyCode);
  // console.log(e.code);
  insert.innerHTML = `
        <table border="3" >
          <tr>
            <th>Key</th>
            <th>Keycode</th>
            <th>Code</th>
          </tr>
          <tr>
            <td>${e.key}</td>
            <td>${e.keyCode}</td>
            <td>${e.code}</td>
          </tr>
        </table>
        `;
});
