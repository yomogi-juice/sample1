function generate() {
  const input = document.getElementById("input").value;
 
  const patterns = [
    `大田プロが${input}を解説`,
    `大田プロは${input}も知っている`,
    `オータコイドにかかれば${input}も解決`,
    `大田プロは${input}について詳しい`

  ];
 
  const random = patterns[Math.floor(Math.random() * patterns.length)];
 
  document.getElementById("output").textContent = random;
}