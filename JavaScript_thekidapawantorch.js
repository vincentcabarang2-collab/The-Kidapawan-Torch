const content = document.getElementById("content");

function showNews() {
  content.innerHTML = `
    <h2>Latest News</h2>
    <ul>
      <li>City council approves new public market.</li>
      <li>Local farmers receive aid from LGU.</li>
      <li>School sports festival opens today.</li>
    </ul>
  `;
}

function showOpinions() {
  content.innerHTML = `
    <h2>Opinions</h2>
    <p><strong>Editorial:</strong> Transparency builds trust in local government.</p>
    <p><strong>Column:</strong> Why youth voices matter in Kidapawan.</p>
  `;
}

function showStories() {
  content.innerHTML = `
    <h2>Stories</h2>
    <p>A young volunteer helps rebuild flood-hit homes.</p>
    <p>A street vendor’s journey to becoming a small business owner.</p>
  `;
}

