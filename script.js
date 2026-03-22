const menuData = [
	{
		category: "Hot Beverages",
		filter: "hot",
		badge: "Hot",
		items: [
			{ name: "Cappuccino", prices: { M: 70, L: 75 }, badge: "Popular", image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=1200&q=80" },
			{ name: "Cafe Latte", prices: { M: 70, L: 75 }, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80" },
			{ name: "Spanish Latte", prices: { M: 80, L: 85 }, image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80" },
			{ name: "Americano", prices: { M: 60, L: 70 }, image: "https://images.unsplash.com/photo-1497636577773-f1231844b336?auto=format&fit=crop&w=1200&q=80" },
			{ name: "Mocha", prices: { M: 85, L: 90 }, image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=1200&q=80" },
			{ name: "Hot Chocolate", price: 85, image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f1f1?auto=format&fit=crop&w=1200&q=80" },
		],
	},
	{
		category: "Iced Beverages",
		filter: "iced",
		badge: "Cold",
		items: [
			{ name: "Iced Latte", prices: { M: 70, L: 75 }, image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1200&q=80" },
			{ name: "Iced Mocha", prices: { M: 85, L: 90 }, badge: "Popular", image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=1200&q=80" },
		],
	},
	{
		category: "Frappé",
		filter: "frappe",
		badge: "Cold",
		items: [
			{ name: "Espresso Frappé", prices: { M: 75, L: 80 }, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1200&q=80" },
			{ name: "Caramel Frappé", prices: { M: 85, L: 90 }, image: "https://images.unsplash.com/photo-1579954115563-e72bf1381629?auto=format&fit=crop&w=1200&q=80" },
		],
	},
	{
		category: "Mojito",
		filter: "mojito",
		badge: "Cold",
		items: [
			{ name: "Classic Mojito", price: 70, image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=1200&q=80" },
			{ name: "Strawberry Mojito", price: 75, image: "https://images.unsplash.com/photo-1514361892635-6db6f4fca3d3?auto=format&fit=crop&w=1200&q=80" },
		],
	},
	{
		category: "Smoothies",
		filter: "smoothies",
		badge: "Cold",
		items: [
			{ name: "Mango Smoothie", prices: { M: 70, L: 75 }, image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=1200&q=80" },
			{ name: "Strawberry Smoothie", prices: { M: 70, L: 75 }, image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=1200&q=80" },
		],
	},
	{
		category: "Milkshakes",
		filter: "milkshakes",
		badge: "Cold",
		items: [
			{ name: "Vanilla Milkshake", prices: { M: 75, L: 80 }, image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&w=1200&q=80" },
			{ name: "Oreo Milkshake", prices: { M: 80, L: 85 }, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=1200&q=80" },
		],
	},
	{
		category: "Desserts",
		filter: "desserts",
		badge: "Popular",
		items: [
			{ name: "Plain Croissant", price: 70, image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=80" },
			{ name: "Chocolate Waffle", price: 95, badge: "Popular", image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=1200&q=80" },
			{ name: "Mini Pancake", price: 90, image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1200&q=80" },
		],
	},
	{
		category: "Matcha & Boba",
		filter: "matcha-boba",
		badge: "Cold",
		items: [
			{ name: "Classic Matcha", price: 85, image: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&w=1200&q=80" },
			{ name: "Boba Tea", price: 85, image: "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=1200&q=80" },
		],
	},
];

const menuContainer = document.querySelector("#menuCategories");

function createPriceMarkup(item) {
	if (item.prices) {
		return `
			<div class="price-stack" aria-label="Available sizes">
				<div class="price-row"><span class="price-label">M</span><span class="price-value">${item.prices.M} EGP</span></div>
				<div class="price-row"><span class="price-label">L</span><span class="price-value">${item.prices.L} EGP</span></div>
			</div>
		`;
	}

	return `<p class="price-single">${item.price} EGP</p>`;
}

function renderMenuSections() {
	if (!menuContainer) {
		return;
	}

	menuContainer.innerHTML = menuData
		.map(
			(category) => `
			<section class="menu-category reveal" data-category="${category.filter}">
				<h3 class="menu-category-title">${category.category}</h3>
				<div class="menu-grid">
					${category.items
						.map(
							(item) => `
							<article class="menu-card reveal" data-filter="${category.filter}" data-hidden="false">
								<div class="menu-thumb">
									<span class="menu-badge">${item.badge || category.badge}</span>
									<img src="${item.image}" alt="${item.name}">
								</div>
								<div class="menu-content">
									<h3>${item.name}</h3>
									${createPriceMarkup(item)}
								</div>
							</article>
						`
						)
						.join("")}
				</div>
			</section>
		`
		)
		.join("");
}

renderMenuSections();

const filterButtons = document.querySelectorAll(".filter-btn");
const menuSections = document.querySelectorAll(".menu-category");
const menuCards = document.querySelectorAll(".menu-card");

function setCardVisibility(card, shouldShow) {
	if (card._hideTimer) {
		window.clearTimeout(card._hideTimer);
		card._hideTimer = null;
	}

	const isHidden = card.dataset.hidden === "true";

	if (shouldShow) {
		if (isHidden) {
			card.style.display = "";
		}
		requestAnimationFrame(() => card.classList.remove("is-hidden"));
		card.dataset.hidden = "false";
		return;
	}

	if (isHidden) {
		return;
	}

	card.classList.add("is-hidden");
	card._hideTimer = window.setTimeout(() => {
		if (!card.classList.contains("is-hidden")) {
			return;
		}
		card.style.display = "none";
		card.dataset.hidden = "true";
		card._hideTimer = null;
	}, 220);
}

function applyMenuFilter(filterKey) {
	menuCards.forEach((card) => {
		const shouldShow = filterKey === "all" || card.dataset.filter === filterKey;
		setCardVisibility(card, shouldShow);
	});

	window.setTimeout(() => {
		menuSections.forEach((section) => {
			const hasVisibleCards = section.querySelector('.menu-card[data-hidden="false"]');
			section.classList.toggle("is-empty", !hasVisibleCards);
		});
	}, 230);
}

filterButtons.forEach((button) => {
	button.addEventListener("click", () => {
		const filter = button.dataset.filter || "all";
		filterButtons.forEach((item) => item.classList.remove("is-active"));
		button.classList.add("is-active");
		applyMenuFilter(filter);
	});
});

const anchorLinks = document.querySelectorAll('a[href^="#"]');

anchorLinks.forEach((link) => {
	link.addEventListener("click", (event) => {
		const href = link.getAttribute("href");
		if (!href || href === "#") {
			return;
		}

		const target = document.querySelector(href);
		if (!target) {
			return;
		}

		event.preventDefault();
		target.scrollIntoView({ behavior: "smooth", block: "start" });
	});
});

const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
	(entries, observerRef) => {
		entries.forEach((entry) => {
			if (!entry.isIntersecting) {
				return;
			}

			entry.target.classList.add("in-view");
			observerRef.unobserve(entry.target);
		});
	},
	{
		threshold: 0.2,
		rootMargin: "0px 0px -50px 0px",
	}
);

revealItems.forEach((item) => observer.observe(item));

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
	contactForm.addEventListener("submit", (event) => {
		event.preventDefault();
		const submitButton = contactForm.querySelector('button[type="submit"]');
		if (!submitButton) {
			return;
		}

		const originalText = submitButton.textContent;
		submitButton.textContent = "Message Sent";
		submitButton.disabled = true;

		setTimeout(() => {
			contactForm.reset();
			submitButton.textContent = originalText;
			submitButton.disabled = false;
		}, 1700);
	});
}

