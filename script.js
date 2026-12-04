// WESTWARD EXPANSION — INTERACTIVE WEBSITE
// Event wording follows the user's uploaded Westward Expansion PDF.
const events=[
["1803","Louisiana Purchase","In 1803 America bought French land. This was approximately 828,000 square miles and nearly doubled the size of America. However, many indigenous tribes already lived in the area so land ownership, contracts and control became contentious."],
["1804-1806","Lewis and Clark Expedition","Lewis and Clark travelled from the Mississippi River to the pacific. Sacagawea, an indigenous Shoshone lady, was vital in helping Lewis and Clark to communicate and navigate. Rather than conducting the first survey of indigenous land, local expertise, commerce and support was employed in this process."],
["1819","Adams-Onís Treaty","An agreement was made between the USA and Spain whereby Florida was given to America. Plus contention regarding territory and demarcation in Western North America was addressed."],
["1820","Missouri Compromise","Congress admitted Missouri as a slave state and Maine as a free state. Apart from this most of the Louisiana Purchase was regulated so that slavery could not exist above the 36°30′ latitude. Although this offered a solution, it did not fully address the question of extending slavery."],
["1830","Indian Removal Act","President Andrew Jackson enacted laws so that removal treaties could be drafted. Due to pressure from federal, state and even military authorities, indigenous people were forcibly relocated from the area to the east of the Mississippi. Later in the decade the Cherokee were also moved on the notorious ‘Trail of Tears’."],
["1845","Texas Annexation","Texas was annexed. As Mexico had never acknowledged Texas’ independence, this exacerbated issues regarding the border between the two countries and helped to contribute to the American-Mexican crisis which culminated in war."],
["1846","Oregon Treaty","The 49th parallel was agreed to be the boundary between the US and GB for their competing interests in Oregon Country. However, Vancouver Island was an exception to this. Both indigenous nations occupied and controlled this area."],
["1846-1848","Mexican-American War","As tensions rose over Texas and the American-Mexican border, war occurred. The 1848 Treaty of Guadalupe Hidalgo stopped hostilities and involved the handing over of large amounts of land to America. Following this, both the Mexican and indigenous inhabitants of this newly acquired land experienced major political, legal and social transformations."],
["1848","California Gold Rush","Gold was discovered at Sutter's Mill and worldwide people travelled to California. Regrettably, Native Californians endured forced relocation together with violent, sickness and community breakdown."],
["1850","Compromise of 1850","Legislation on slavery and the Mexican Cession was produced. California was admitted as a free state and Utah and New Mexico were established as territories. An amended Fugitive Slave Act was also enacted. Although this slowed down secession, it served to increase division within America."],
["1853-1854","Gadsden Purchase","Extra land was obtained from Mexico. Now predominantly Arizona and New Mexico, this was helpful in identifying today’s US-Mexico border for this region."],
["1862","Homestead and Pacific Railway Acts","People could be granted up to 160 acres of Crown land, which they then had to inhabit and improve. The Pacific Railway Acts enabled the construction of a railway connecting America’s Eastern and Western railways. These acts thus not only encouraged migration and economic development, but also quickened the invasion and re-modernisation of First Nation’s land."],
["1865","Civil War Ends","Civil War concluded in 1865. Also in that year the 13th Amendment outlawed slavery within our country. Yet, there was still much discussion regarding the concepts of freedom, identity, property and governmental control post-1865."]
];
const timeline=document.getElementById("timeline-buttons"),details=document.getElementById("event-details");
function showEvent(i){const e=events[i];details.innerHTML=`<span class="detail-year">${e[0]}</span><h3>${e[1]}</h3><p>${e[2]}</p>`;document.querySelectorAll(".timeline-button").forEach((b,n)=>{b.classList.toggle("active",n===i);b.setAttribute("aria-pressed",n===i?"true":"false")})}
events.forEach((e,i)=>{const b=document.createElement("button");b.className="timeline-button";b.type="button";b.textContent=`${e[0]} · ${e[1]}`;b.setAttribute("aria-label",`${e[0]}: ${e[1]}`);b.addEventListener("click",()=>showEvent(i));timeline.appendChild(b)});showEvent(0);

const people=[
["Sacagawea","Historical figure","Sacagawea translated and mediated for the Lewis and Clark Expedition. Her linguistic and other skills were of great importance in the expedition’s dealings with indigenous people."],
["Meriwether Lewis","Historical figure","Lewis, along with William Clark, headed an expedition which aimed to explore and illustrate America’s interests and understanding of the newly annexed Louisiana Purchase."],
["William Clark","Historical figure","Clark too led an expedition. He recorded the expedition’s progress and gave information and commentary on the West."],
["Andrew Jackson","U.S. president","This presidency encouraged the re-location of indigenous people. It enacted the ‘Indian Removal Act’ in 1830 so that re-location could occur."],
["James K. Polk","U.S. president","Polk’s government was involved in the annexation of Texas, setting the Oregon border and having conflict with Mexico. The latter issue led to extensive geographical alteration."],
["John Ross","Cherokee leader","Ross was against the re-location of the Cherokees. He campaigned for the Cherokees’ rights and land, using methods including petitioning, negotiation and legal procedures."]
];
people.forEach(([n,r,d])=>{const c=document.createElement("article");c.className="info-card";c.innerHTML=`<span class="tag">${r}</span><h3>${n}</h3><p>${d}</p>`;document.getElementById("people-grid").appendChild(c)});

const docs=[
["Louisiana Purchase Treaty","1803","This enabled America to buy the Louisiana Territory from France for $ 15 million. Although greatly significant for America, it failed to fully define the position and power of indigenous people."],
["Indian Removal Act","1830","This allowed the President to negotiate re-location treaties with indigenous people. Typically, re-location was achieved through a combination of persuasion, deceit and also physical re-location of indigenous people."],
["Homestead Act","1862","Again, up to 160 acres of Crown land could be given to somebody. As with previously, this land then needed to be occupied and improved. The occupation policy encouraged the absorption of Aboriginal land into state and private ownership."],
["Pacific Railway Acts","1862","Congress authorised funds for the building of a novel railway which would inter-connect America’s Eastern and Western railway systems. As aforementioned, this had a huge effect on transport and commerce. Moreover, it again assisted in the invasion of First Nation’s land."]
];
docs.forEach(([n,y,d])=>{const c=document.createElement("article");c.className="info-card";c.innerHTML=`<span class="tag">${y}</span><h3>${n}</h3><p>${d}</p>`;document.getElementById("documents-grid").appendChild(c)});
