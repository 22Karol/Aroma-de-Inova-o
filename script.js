// Global State
let order = []
let currentRating = 5
let selectedMeetingType = ""
let selectedPaymentMethod = ""
let selectedDeliveryOption = "pickup"

// Menu Data
const menuCategories = [
  {
    id: "cafes-classicos",
    title: "Cafés Clássicos",
    icon: "fas fa-coffee",
    items: [
      {
        name: "Espresso",
        price: "R$ 9,00",
        size: "60ml",
        description:
          "Café puro e intenso, extraído com pressão perfeita. Grãos 100% arábica torrados artesanalmente, resultando em uma bebida encorpada com crema dourada e aroma marcante.",
        image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=400&h=300",
        allergens: ["strong-coffee"],
      },
      {
        name: "Cappuccino",
        price: "R$ 14,00",
        size: "180ml",
        description:
          "Espresso cremoso coberto com leite vaporizado e espuma aveludada. Finalizado com canela em pó e arte latte personalizada, criando uma experiência visual e gustativa única.",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=400&h=300",
        allergens: ["milk"],
      },
      {
        name: "Latte",
        price: "R$ 14,00",
        size: "240ml",
        description:
          "Espresso suave misturado com leite vaporizado cremoso. Textura sedosa e sabor equilibrado, perfeito para quem aprecia a harmonia entre café e leite.",
        image: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&w=400&h=300",
        allergens: ["milk"],
      },
      {
        name: "Mocha",
        price: "R$ 16,00",
        size: "240ml",
        description:
          "Espresso combinado com chocolate belga derretido e leite cremoso. Coberto com chantilly artesanal e raspas de chocolate, uma indulgência irresistível.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=400&h=300",
        allergens: ["milk"],
      },
      {
        name: "Café Gelado",
        price: "R$ 12,00",
        size: "300ml",
        description:
          "Espresso resfriado servido com gelo, leite gelado e um toque de xarope de baunilha. Refrescante e energizante, ideal para dias quentes.",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&h=300",
        allergens: ["milk"],
      },
    ],
  },
  {
    id: "bebidas-geladas",
    title: "Bebidas Geladas",
    icon: "fas fa-snowflake",
    items: [
      {
        name: "Frappé de Café",
        price: "R$ 18,00",
        size: "400ml",
        description:
          "Café gelado batido com gelo, leite e açúcar, criando uma textura cremosa e espumosa. Finalizado com chantilly e calda de caramelo.",
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=400&h=300",
        allergens: ["milk"],
      },
      {
        name: "Chai Gelado",
        price: "R$ 16,00",
        size: "350ml",
        description:
          "Blend aromático de especiarias indianas com leite gelado. Canela, cardamomo, gengibre e cravo criam uma bebida exótica e refrescante.",
        image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=400&h=300",
        allergens: ["milk"],
      },
      {
        name: "Suco Natural",
        price: "R$ 12,00",
        size: "300ml",
        description:
          "Suco de laranja espremido na hora, rico em vitamina C e sem conservantes. Polpa natural preservada para máximo sabor e nutrição.",
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=400&h=300",
        allergens: ["vegan"],
      },
      {
        name: "Cold Brew",
        price: "R$ 15,00",
        size: "350ml",
        description:
          "Café extraído a frio por 12 horas, resultando em sabor suave e menos acidez. Servido puro ou com leite, destacando notas doces naturais.",
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=400&h=300",
        allergens: ["strong-coffee"],
      },
    ],
  },
  // Add more categories here...
]

// Initialize the application
document.addEventListener("DOMContentLoaded", () => {
  initializeApp()
  setupEventListeners()
  renderMenu()
})

function initializeApp() {
  // Set minimum date for reservations (today)
  const today = new Date().toISOString().split("T")[0]
  const dateInput = document.getElementById("res-date")
  const eventDateInput = document.getElementById("event-date")

  if (dateInput) dateInput.min = today
  if (eventDateInput) eventDateInput.min = today
}

function setupEventListeners() {
  // Header buttons
  document.getElementById("order-btn").addEventListener("click", () => openModal("order-modal"))
  document.getElementById("reservation-btn").addEventListener("click", () => openModal("reservation-modal"))
  document.getElementById("bulk-order-btn").addEventListener("click", () => openModal("bulk-order-modal"))
  document.getElementById("feedback-btn").addEventListener("click", () => openModal("feedback-modal"))

  // Close modal buttons
  document.querySelectorAll(".close-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const modal = e.target.closest(".modal")
      closeModal(modal.id)
    })
  })

  // Modal background clicks
  document.querySelectorAll(".modal").forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeModal(modal.id)
      }
    })
  })

  // Order management
  document.getElementById("proceed-payment").addEventListener("click", () => {
    closeModal("order-modal")
    openModal("payment-modal")
    updatePaymentSummary()
  })

  document.getElementById("cancel-order").addEventListener("click", clearOrder)
  document.getElementById("confirm-order").addEventListener("click", confirmOrder)

  // Delivery options
  document.querySelectorAll('input[name="delivery"]').forEach((radio) => {
    radio.addEventListener("change", handleDeliveryChange)
  })

  // Payment methods
  document.querySelectorAll(".payment-method").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      selectPaymentMethod(e.target.closest(".payment-method").dataset.method)
    })
  })

  // Meeting types
  document.querySelectorAll(".meeting-type").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      selectMeetingType(e.target.closest(".meeting-type").dataset.type)
    })
  })

  // Rating stars
  document.querySelectorAll(".star").forEach((star) => {
    star.addEventListener("click", (e) => {
      setRating(Number.parseInt(e.target.dataset.rating))
    })
  })

  // Form submissions
  document.getElementById("confirm-reservation").addEventListener("click", submitReservation)
  document.getElementById("confirm-bulk-order").addEventListener("click", submitBulkOrder)
  document.getElementById("submit-feedback").addEventListener("click", submitFeedback)
}

function renderMenu() {
  const container = document.getElementById("menu-container")

  menuCategories.forEach((category) => {
    const section = document.createElement("section")
    section.className = "space-y-4 sm:space-y-6"

    section.innerHTML = `
            <div class="flex items-center gap-3 mb-4 sm:mb-6 px-2">
                <div class="p-2 sm:p-3 bg-gradient-to-br from-gold/20 to-gold/10 rounded-xl border border-gold/30">
                    <i class="${category.icon} h-5 w-5 sm:h-6 sm:w-6 text-gold"></i>
                </div>
                <h2 class="text-xl sm:text-3xl font-serif font-bold text-dark-brown">${category.title}</h2>
            </div>
            <div class="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                ${category.items.map((item) => renderProductCard(item, category.id)).join("")}
            </div>
        `

    container.appendChild(section)
  })
}

function renderProductCard(item, categoryId) {
  const allergenIcons = item.allergens
    ? item.allergens
        .map((allergen) => {
          switch (allergen) {
            case "gluten":
              return '<i class="fas fa-wheat text-orange-600" title="Glúten"></i>'
            case "milk":
              return '<i class="fas fa-glass-water text-blue-600" title="Lactose"></i>'
            case "vegan":
              return '<i class="fas fa-leaf text-green-600" title="Vegano"></i>'
            case "lactose-free":
              return '<span class="text-xs bg-green-100 text-green-800 px-1 rounded" title="Sem Lactose">SL</span>'
            case "strong-coffee":
              return '<span class="text-xs bg-red-100 text-red-800 px-1 rounded" title="Café Forte">CF</span>'
            default:
              return ""
          }
        })
        .join(" ")
    : ""

  return `
        <div class="product-card">
            <div class="relative">
                <img src="${item.image}" alt="${item.name}" class="product-image">
                <div class="absolute top-2 right-2 bg-dark-brown text-beige px-2 py-1 rounded text-xs font-bold">
                    ${item.size}
                </div>
                <div class="absolute top-2 left-2 flex space-x-1">
                    ${allergenIcons}
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${item.name}</h3>
                <p class="product-description">${item.description}</p>
                <div class="flex justify-between items-center">
                    <span class="product-price">${item.price}</span>
                    <button class="add-btn ${getButtonColor(categoryId)}" onclick="addToOrder('${item.name}', '${item.price}', '${item.image}', '${categoryId}')">
                        <i class="fas fa-plus mr-1"></i>
                        Adicionar
                    </button>
                </div>
            </div>
        </div>
    `
}

function getButtonColor(categoryId) {
  const colors = {
    "cafes-classicos": "bg-gradient-to-r from-emerald-600 to-emerald-400 hover:from-emerald-700 hover:to-emerald-500",
    "bebidas-geladas": "bg-gradient-to-r from-cyan-600 to-cyan-400 hover:from-cyan-700 hover:to-cyan-500",
    "doces-artesanais": "bg-gradient-to-r from-pink-600 to-pink-400 hover:from-pink-700 hover:to-pink-500",
    "salgados-lanches": "bg-gradient-to-r from-orange-600 to-orange-400 hover:from-orange-700 hover:to-orange-500",
    "especiais-casa": "bg-gradient-to-r from-purple-600 to-purple-400 hover:from-purple-700 hover:to-purple-500",
    "opcoes-saudaveis": "bg-gradient-to-r from-green-600 to-green-400 hover:from-green-700 hover:to-green-500",
  }
  return colors[categoryId] || "bg-gradient-to-r from-gold to-caramel hover:from-gold hover:to-dark-brown"
}

// Order Management Functions
function addToOrder(name, price, image, categoryId) {
  const existingItem = order.find((item) => item.name === name)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    order.push({
      name,
      price,
      image,
      quantity: 1,
    })
  }

  updateOrderDisplay()
  updateOrderCount()
}

function updateQuantity(name, newQuantity) {
  if (newQuantity === 0) {
    order = order.filter((item) => item.name !== name)
  } else {
    const item = order.find((item) => item.name === name)
    if (item) {
      item.quantity = newQuantity
    }
  }

  updateOrderDisplay()
  updateOrderCount()
}

function updateOrderDisplay() {
  const container = document.getElementById("order-items")

  if (order.length === 0) {
    container.innerHTML = '<p class="text-gray-500 text-center">Seu pedido está vazio</p>'
    return
  }

  container.innerHTML = order
    .map(
      (item) => `
        <div class="order-item">
            <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded">
            <div class="flex-1">
                <h4 class="font-bold">${item.name}</h4>
                <p class="text-gold font-bold">${item.price}</p>
            </div>
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateQuantity('${item.name}', ${item.quantity - 1})">
                    <i class="fas fa-minus"></i>
                </button>
                <span class="mx-2 font-bold">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity('${item.name}', ${item.quantity + 1})">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
            <button class="remove-btn" onclick="updateQuantity('${item.name}', 0)">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `,
    )
    .join("")

  updateOrderTotal()
}

function updateOrderCount() {
  const count = order.reduce((total, item) => total + item.quantity, 0)
  document.getElementById("order-count").textContent = count

  const orderBtn = document.getElementById("order-btn")
  if (count > 0) {
    orderBtn.classList.add("animate-pulse", "ring-4", "ring-gold/30")
  } else {
    orderBtn.classList.remove("animate-pulse", "ring-4", "ring-gold/30")
  }
}

function updateOrderTotal() {
  const total = calculateTotal()
  document.getElementById("order-total").textContent = formatPrice(total)
}

function calculateTotal() {
  const subtotal = order.reduce((total, item) => {
    const price = Number.parseFloat(item.price.replace("R$ ", "").replace(",", "."))
    return total + price * item.quantity
  }, 0)

  const deliveryFee = selectedDeliveryOption === "delivery" ? 10 : 0
  return subtotal + deliveryFee
}

function formatPrice(value) {
  return `R$ ${value.toFixed(2).replace(".", ",")}`
}

function clearOrder() {
  order = []
  selectedPaymentMethod = ""
  selectedDeliveryOption = "pickup"
  updateOrderDisplay()
  updateOrderCount()
  closeModal("order-modal")
  closeModal("payment-modal")
}

// Modal Functions
function openModal(modalId) {
  document.getElementById(modalId).classList.add("active")
  document.body.style.overflow = "hidden"
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove("active")
  document.body.style.overflow = "auto"
}

// Payment Functions
function handleDeliveryChange(e) {
  selectedDeliveryOption = e.target.value
  const addressForm = document.getElementById("address-form")
  const deliveryFeeRow = document.getElementById("delivery-fee-row")
  const warningDiv = document.getElementById("minimum-order-warning")

  if (selectedDeliveryOption === "delivery") {
    addressForm.classList.remove("hidden")
    deliveryFeeRow.classList.remove("hidden")

    const subtotal = order.reduce((total, item) => {
      const price = Number.parseFloat(item.price.replace("R$ ", "").replace(",", "."))
      return total + price * item.quantity
    }, 0)

    if (subtotal < 30) {
      warningDiv.classList.remove("hidden")
      document.getElementById("missing-amount").textContent = formatPrice(30 - subtotal)
      document.querySelectorAll(".payment-method").forEach((btn) => (btn.disabled = true))
    } else {
      warningDiv.classList.add("hidden")
      document.querySelectorAll(".payment-method").forEach((btn) => (btn.disabled = false))
    }
  } else {
    addressForm.classList.add("hidden")
    deliveryFeeRow.classList.add("hidden")
    warningDiv.classList.add("hidden")
    document.querySelectorAll(".payment-method").forEach((btn) => (btn.disabled = false))
  }

  updatePaymentSummary()
}

function selectPaymentMethod(method) {
  selectedPaymentMethod = method

  document.querySelectorAll(".payment-method").forEach((btn) => {
    btn.classList.remove("selected")
  })

  document.querySelector(`[data-method="${method}"]`).classList.add("selected")
  document.getElementById("confirm-order").disabled = false
}

function updatePaymentSummary() {
  const subtotal = order.reduce((total, item) => {
    const price = Number.parseFloat(item.price.replace("R$ ", "").replace(",", "."))
    return total + price * item.quantity
  }, 0)

  const deliveryFee = selectedDeliveryOption === "delivery" ? 10 : 0
  const total = subtotal + deliveryFee

  document.getElementById("payment-subtotal").textContent = formatPrice(subtotal)
  document.getElementById("payment-total").textContent = formatPrice(total)
}

function confirmOrder() {
  if (!selectedPaymentMethod) {
    alert("Por favor, selecione uma forma de pagamento.")
    return
  }

  let message = `Pedido confirmado!\n\nForma de pagamento: ${selectedPaymentMethod}\n`

  if (selectedDeliveryOption === "delivery") {
    const street = document.getElementById("street").value
    const number = document.getElementById("number").value
    const complement = document.getElementById("complement").value

    if (!street || !number) {
      alert("Por favor, preencha o endereço completo.")
      return
    }

    message += `Entrega: ${street}, ${number}`
    if (complement) message += `, ${complement}`
  } else {
    message += "Retirada no balcão"
  }

  alert(message)
  clearOrder()
}

// Reservation Functions
function selectMeetingType(type) {
  selectedMeetingType = type

  document.querySelectorAll(".meeting-type").forEach((btn) => {
    btn.classList.remove("selected")
  })

  document.querySelector(`[data-type="${type}"]`).classList.add("selected")
  document.getElementById("reservation-form").classList.remove("hidden")
}

function submitReservation() {
  const name = document.getElementById("res-name").value
  const phone = document.getElementById("res-phone").value
  const date = document.getElementById("res-date").value
  const time = document.getElementById("res-time").value
  const guests = document.getElementById("res-guests").value

  if (!name || !phone || !date || !time || !guests || !selectedMeetingType) {
    alert("Por favor, preencha todos os campos obrigatórios.")
    return
  }

  alert(
    `Reserva confirmada!\n\nTipo: ${selectedMeetingType}\nNome: ${name}\nData: ${date}\nHorário: ${time}\nPessoas: ${guests}`,
  )
  closeModal("reservation-modal")

  // Reset form
  document.getElementById("reservation-form").reset()
  selectedMeetingType = ""
  document.querySelectorAll(".meeting-type").forEach((btn) => btn.classList.remove("selected"))
  document.getElementById("reservation-form").classList.add("hidden")
}

// Bulk Order Functions
function submitBulkOrder() {
  const eventType = document.getElementById("event-type").value
  const eventDate = document.getElementById("event-date").value
  const eventTime = document.getElementById("event-time").value
  const guestCount = document.getElementById("guest-count").value
  const contactName = document.getElementById("contact-name").value
  const contactPhone = document.getElementById("contact-phone").value
  const contactEmail = document.getElementById("contact-email").value
  const items = document.getElementById("bulk-items").value

  if (
    !eventType ||
    !eventDate ||
    !eventTime ||
    !guestCount ||
    !contactName ||
    !contactPhone ||
    !contactEmail ||
    !items
  ) {
    alert("Por favor, preencha todos os campos obrigatórios.")
    return
  }

  if (Number.parseInt(guestCount) < 20) {
    alert("O número mínimo de convidados para encomendas é 20.")
    return
  }

  alert(
    `Encomenda recebida!\n\nTipo: ${eventType}\nData: ${eventDate}\nConvidados: ${guestCount}\nContato: ${contactName}\n\nEntraremos em contato em até 24 horas.`,
  )
  closeModal("bulk-order-modal")

  // Reset form
  document.querySelector("#bulk-order-modal form").reset()
}

// Feedback Functions
function setRating(rating) {
  currentRating = rating

  document.querySelectorAll(".star").forEach((star, index) => {
    if (index < rating) {
      star.classList.add("active")
    } else {
      star.classList.remove("active")
    }
  })
}

function submitFeedback() {
  const name = document.getElementById("feedback-name").value
  const comment = document.getElementById("feedback-comment").value

  if (!name || !comment) {
    alert("Por favor, preencha seu nome e comentário.")
    return
  }

  alert(`Obrigado pelo seu feedback, ${name}!\n\nAvaliação: ${currentRating} estrelas\nComentário: ${comment}`)
  closeModal("feedback-modal")

  // Reset form
  document.querySelector("#feedback-modal form").reset()
  setRating(5)
}
