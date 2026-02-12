// ============================================
// PAINEL ADMINISTRATIVO
// ============================================

function updateAdminStats() {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const totalSales = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + parseFloat(order.total || 0), 0);
    
    // Contar clientes únicos
    const uniqueEmails = [...new Set(orders.map(o => o.email || o.customer))];
    const totalCustomers = uniqueEmails.length;

    // Atualizar elementos
    document.getElementById('totalCourses').textContent = courses.length;
    document.getElementById('totalSales').textContent = totalSales;
    document.getElementById('totalRevenue').textContent = `R$ ${totalRevenue.toFixed(2)}`;
    document.getElementById('totalCustomers').textContent = totalCustomers;

    // Renderizar pedidos
    renderOrders(orders);
    renderCoursesList();
}

function renderOrders(orders) {
    const tbody = document.getElementById('ordersTable');

    if (orders.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; color: #9ca3af; padding: 2rem;">
                    Nenhum pedido ainda. Comece a vender!
                </td>
            </tr>
        `;
        return;
    }

    // Mostrar apenas os últimos 10 pedidos
    const recentOrders = orders.slice(-10).reverse();

    tbody.innerHTML = recentOrders.map(order => `
        <tr>
            <td><strong>${order.id || 'N/A'}</strong></td>
            <td>${order.customer || order.email || 'Cliente'}</td>
            <td><strong>R$ ${parseFloat(order.total || 0).toFixed(2)}</strong></td>
            <td>
                <span class="status-badge status-${order.status || 'pending'}">
                    ${order.status === 'approved' ? '✓ Aprovado' : '⏳ Pendente'}
                </span>
            </td>
            <td>${order.date || 'N/A'}</td>
        </tr>
    `).join('');
}

function renderCoursesList() {
    const coursesList = document.getElementById('coursesList');

    coursesList.innerHTML = courses.map(course => `
        <div style="background: #f9fafb; padding: 1rem; border-radius: 8px; border-left: 4px solid #6366f1;">
            <div style="display: grid; grid-template-columns: 1fr 2fr 1fr; gap: 1rem; align-items: center;">
                <div style="text-align: center; font-size: 2rem;">${course.emoji}</div>
                <div>
                    <h4 style="margin: 0; color: #1f2937;">${course.title}</h4>
                    <p style="margin: 0.25rem 0; color: #6b7280; font-size: 0.9rem;">Por ${course.instructor}</p>
                    <p style="margin: 0.25rem 0; color: #6b7280; font-size: 0.9rem;">📊 ${course.students.toLocaleString('pt-BR')} alunos</p>
                </div>
                <div style="text-align: right;">
                    <div style="font-size: 1.5rem; font-weight: 700; color: #6366f1;">R$ ${course.price.toFixed(2)}</div>
                    <div style="font-size: 0.85rem; color: #6b7280;">⭐ ${course.rating} (${course.reviews})</div>
                </div>
            </div>
        </div>
    `).join('');
}

// Inicializar ao carregar a página
document.addEventListener('DOMContentLoaded', function() {
    updateAdminStats();

    // Atualizar a cada 5 segundos
    setInterval(updateAdminStats, 5000);
});
