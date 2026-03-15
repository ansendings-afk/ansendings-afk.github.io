const friendLinks = [
  {
    name: "Moonlight阿西西",
    url: "https://wwbfk.lanzoub.com/iOFq03knxw6d",
    desc: "密码:6f51"
  },
  {
    name: "UU远程",
    url: "https://uuyc.163.com/",
    desc: ""
  },
  {
    name: "",
    url: "",
    desc: ""
}
];
function renderFriendLinks() {
const container = document.getElementById("linksContainer");
if (!container) return;
container.innerHTML = "";
if (friendLinks && friendLinks.length > 0) {
  friendLinks.forEach(link => {
    const linkItem = document.createElement("div");
    linkItem.innerHTML = 
    `
      <a href="${link.url}" target="_blank">${link.name}</a>
      ${link.desc ? `<span> - ${link.desc}</span>` : ""}
    `;
    container.appendChild(linkItem);
  });
} else {
  container.innerHTML = "<p>暂无友情链接</p>";
}
}
renderFriendLinks();