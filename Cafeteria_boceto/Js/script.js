
document.addEventListener('DOMContentLoaded', function() {

    const productos = productosData;
    console.log('Productos cargados desde productos.js:', productos);
    
    let productoSeleccionado = null;
    let cantidadSeleccionada = 1;
    let ingredientesSeleccionados = {};
    
    mostrarCategoria('destacados');
    
    document.querySelectorAll('.pestana').forEach(pestana => {
        pestana.addEventListener('click', function() {
            document.querySelectorAll('.pestana').forEach(p => p.classList.remove('active'));
            this.classList.add('active');
            
            const categoria = this.getAttribute('data-categoria');
            mostrarCategoria(categoria);
        });
    });
    

    const modal = document.getElementById('modal-seleccion');
    const btnCancelar = document.getElementById('btn-cancelar');
    const btnAnadir = document.getElementById('btn-anadir');
    const btnDecrementar = document.getElementById('decrementar');
    const btnIncrementar = document.getElementById('incrementar');
    
    if (modal && btnCancelar && btnAnadir && btnDecrementar && btnIncrementar) {
        btnCancelar.addEventListener('click', cerrarModal);
        btnAnadir.addEventListener('click', añadirAlCarrito);
        btnDecrementar.addEventListener('click', () => cambiarCantidad(-1));
        btnIncrementar.addEventListener('click', () => cambiarCantidad(1));
        
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                cerrarModal();
            }
        });
    }
    
    function mostrarCategoria(categoria) {
        const grid = document.getElementById('productos-grid');
        grid.innerHTML = '';
        
        let productosFiltrados;
        
        if (categoria === 'destacados') {
            productosFiltrados = productos.filter(p => p.destacado === true);
        } else {
            productosFiltrados = productos.filter(p => p.etiqueta === categoria);
        }
        
        console.log('Productos de ' + categoria + ':', productosFiltrados);
        
        for (let i = 0; i < 8; i++) {
            const div = document.createElement('div');
            div.className = 'producto-item';
            
            if (i < productosFiltrados.length) {
                const producto = productosFiltrados[i];
                div.innerHTML = '<img src="' + producto.imagen + '" alt="' + producto.titulo + '" class="producto-imagen">' +
                                '<div class="producto-titulo">' + producto.titulo + '</div>' +
                                '<div class="producto-precio">' + producto.precio.toFixed(2).replace('.', ',') + '€</div>';
                div.addEventListener('click', () => abrirModal(producto));
            } else {
                div.innerHTML = '<div class="sin-imagen">Me quemooo</div>' +
                                '<div class="producto-titulo">Gasolina</div>' +
                                '<div class="producto-precio">0,50€</div>';
            }
            
            grid.appendChild(div);
        }
    }
    
    function abrirModal(producto) {
        if (!document.getElementById('modal-seleccion')) {
            console.log('Modal no encontrado');
            return;
        }
        
        productoSeleccionado = producto;
        cantidadSeleccionada = 1;
        ingredientesSeleccionados = {};
        
        document.getElementById('modal-imagen').src = producto.imagen;
        document.getElementById('modal-imagen').alt = producto.titulo;
        document.getElementById('modal-titulo').textContent = producto.titulo;
        document.getElementById('modal-precio').textContent = producto.precio.toFixed(2).replace('.', ',') + '€';
        document.getElementById('cantidad').textContent = cantidadSeleccionada;
        
        crearIngredientesDelProducto();

        modal.style.display = 'flex';
    }
    
    function crearIngredientesDelProducto() {
        const container = document.getElementById('ingredientes-container');
        container.innerHTML = '';
        
        const ingredientesProducto = productoSeleccionado.ingredientes || [];
        
        if (ingredientesProducto.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: #666; font-style: italic;">Este producto no tiene ingredientes personalizables</p>';
            return;
        }
        
        ingredientesProducto.forEach(ingredienteKey => {
            if (ingredientesAdicionales[ingredienteKey]) {
                const ingrediente = ingredientesAdicionales[ingredienteKey];
                const div = document.createElement('div');
                div.className = 'ingrediente-item';
                
                div.innerHTML = `
                    <div class="ingrediente-info">
                        <img src="${ingrediente.imagen}" alt="${ingrediente.nombre}" class="ingrediente-imagen" onerror="this.style.display='none'">
                        <span class="ingrediente-nombre">${ingrediente.nombre}</span>
                        <span class="ingrediente-precio">+${ingrediente.precio.toFixed(2).replace('.', ',')}€</span>
                    </div>
                    <div class="ingrediente-contador">
                        <button class="contador-btn" onclick="cambiarIngrediente('${ingredienteKey}', -1)">-</button>
                        <span class="contador-valor" id="ingrediente-${ingredienteKey}">1</span>
                        <button class="contador-btn" onclick="cambiarIngrediente('${ingredienteKey}', 1)">+</button>
                    </div>
                `;
                
                container.appendChild(div);
                ingredientesSeleccionados[ingredienteKey] = 1;
            }
        });
    }
    
    function cambiarCantidad(cambio) {
        cantidadSeleccionada = Math.max(1, cantidadSeleccionada + cambio);
        document.getElementById('cantidad').textContent = cantidadSeleccionada;
    }
    
    window.cambiarIngrediente = function(ingrediente, cambio) {
        ingredientesSeleccionados[ingrediente] = Math.max(0, Math.min(10, ingredientesSeleccionados[ingrediente] + cambio));
        document.getElementById('ingrediente-' + ingrediente).textContent = ingredientesSeleccionados[ingrediente];
    }
    
    function cerrarModal() {
        modal.style.display = 'none';
        productoSeleccionado = null;
    }
    
    function añadirAlCarrito() {
        cerrarModal();
    }
});
