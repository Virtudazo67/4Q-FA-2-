function calculateSubtotal(service, sessions) {
    let price = 0;
    switch(service) {
        case "Dental check-up": price = 850;
        break; 
        case "Eye check-up": price = 900;
        break; 
        case "Physical Exam": price = 800;
        break; 
        default: return "Service not found"; 
    }
    return price*sessions; 
}

function calculateDiscount(total, cusType) {
    if (cusType === "PWD/Senior") { 
        return total*0.15; 
    } else {
        return 0;
    }   
}

function printSummary() {
    const name = document.getElementById("fullname").value;
    const id = document.getElementById("idnum").value; 
    const service = document.getElementById("service").value; 
    const sessions = parseInt(document.getElementById("sessions").value); 
    const custType = document.getElementById("cusType").value; 

    const subtotal = calculateSubtotal(service, sessions); 
    const discount = calculateDiscount(subtotal, custType); 
    const finalTotal = subtotal - discount; 

    const summaryDiv = document.getElementById("summary");
    const content = document.getElementById("summarycontent");

    summaryDiv.style.display = "block";
    content.innerHTML = `
        <p><strong>Name:</strong> ${name}</p> 
        <p><strong>ID #:</strong> ${id}</p> 
        <p><strong>Order:</strong> ${service}</p> 
        <p><strong>Quantity:</strong> ${sessions}</p> 
        <p><strong>Subtotal:</strong> PHP ${subtotal}</p> 
        <p><strong>Discount:</strong> PHP ${discount}</p> 
        <p><strong>Total:</strong> PHP ${finalTotal}</p> 
        <p>Thank you for booking with us!</p>
    `;

    return false;
}