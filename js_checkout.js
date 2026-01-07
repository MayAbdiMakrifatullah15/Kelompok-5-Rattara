(function ($) {
    "use strict";

    $(document).ready(function($){
        
        // Format Rupiah
        function formatRupiah(angka) {
            var number_string = angka.toString(),
                sisa = number_string.length % 3,
                rupiah = number_string.substr(0, sisa),
                ribuan = number_string.substr(sisa).match(/\d{3}/g);
            
            if (ribuan) {
                separator = sisa ? '.' : '';
                rupiah += separator + ribuan.join('.');
            }
            return 'Rp ' + rupiah;
        }

        // Generate Order Number
        function generateOrderNumber() {
            var date = new Date();
            var year = date.getFullYear();
            var month = String(date.getMonth() + 1).padStart(2, '0');
            var day = String(date.getDate()).padStart(2, '0');
            var random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
            return 'ORD-' + year + month + day + '-' + random;
        }

        // Get order data from localStorage
        function getOrderData() {
            var orderData = localStorage.getItem('orderData');
            if (orderData) {
                return JSON.parse(orderData);
            }
            return null;
        }

        // Save order data to localStorage
        function saveOrderData(orderData) {
            localStorage.setItem('orderData', JSON.stringify(orderData));
        }

        // Validate checkout form
        function validateCheckoutForm() {
            var isValid = true;
            var errors = [];

            // Validate billing address
            var name = $('#billing-name').val().trim();
            var email = $('#billing-email').val().trim();
            var address = $('#billing-address').val().trim();
            var phone = $('#billing-phone').val().trim();

            if (!name) {
                isValid = false;
                errors.push('Nama harus diisi');
                $('#billing-name').addClass('error');
            } else {
                $('#billing-name').removeClass('error');
            }

            if (!email) {
                isValid = false;
                errors.push('Email harus diisi');
                $('#billing-email').addClass('error');
            } else if (!isValidEmail(email)) {
                isValid = false;
                errors.push('Format email tidak valid');
                $('#billing-email').addClass('error');
            } else {
                $('#billing-email').removeClass('error');
            }

            if (!address) {
                isValid = false;
                errors.push('Alamat harus diisi');
                $('#billing-address').addClass('error');
            } else {
                $('#billing-address').removeClass('error');
            }

            if (!phone) {
                isValid = false;
                errors.push('Nomor telepon harus diisi');
                $('#billing-phone').addClass('error');
            } else if (!isValidPhone(phone)) {
                isValid = false;
                errors.push('Format nomor telepon tidak valid');
                $('#billing-phone').addClass('error');
            } else {
                $('#billing-phone').removeClass('error');
            }

            // Validate payment method
            var paymentMethod = $('input[name="payment-method"]:checked').val();
            if (!paymentMethod) {
                isValid = false;
                errors.push('Pilih metode pembayaran');
            }

            // If credit card is selected, validate card details
            if (paymentMethod === 'credit-card') {
                var cardNumber = $('#card-number').val().trim();
                var cardName = $('#card-name').val().trim();
                var cardExpiry = $('#card-expiry').val().trim();
                var cardCvv = $('#card-cvv').val().trim();

                if (!cardNumber || cardNumber.replace(/\s/g, '').length < 16) {
                    isValid = false;
                    errors.push('Nomor kartu tidak valid');
                    $('#card-number').addClass('error');
                } else {
                    $('#card-number').removeClass('error');
                }

                if (!cardName) {
                    isValid = false;
                    errors.push('Nama di kartu harus diisi');
                    $('#card-name').addClass('error');
                } else {
                    $('#card-name').removeClass('error');
                }

                if (!cardExpiry || !/^\d{2}\/\d{2}$/.test(cardExpiry)) {
                    isValid = false;
                    errors.push('Tanggal kadaluarsa tidak valid (format: MM/YY)');
                    $('#card-expiry').addClass('error');
                } else {
                    $('#card-expiry').removeClass('error');
                }

                if (!cardCvv || cardCvv.length < 3) {
                    isValid = false;
                    errors.push('CVV tidak valid');
                    $('#card-cvv').addClass('error');
                } else {
                    $('#card-cvv').removeClass('error');
                }
            }

            if (!isValid && errors.length > 0) {
                showNotification('error', errors.join('<br>'));
            }

            return isValid;
        }

        // Email validation
        function isValidEmail(email) {
            var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }

        // Phone validation
        function isValidPhone(phone) {
            var re = /^[0-9]{10,13}$/;
            return re.test(phone.replace(/[^0-9]/g, ''));
        }

        // Show notification
        function showNotification(type, message) {
            var alertClass = type === 'error' ? 'alert-danger' : 'alert-success';
            var icon = type === 'error' ? 'fa-exclamation-circle' : 'fa-check-circle';
            
            var notification = '<div class="alert ' + alertClass + ' alert-dismissible fade show" role="alert" style="position: fixed; top: 20px; right: 20px; z-index: 9999; min-width: 300px;">' +
                '<i class="fas ' + icon + '"></i> ' + message +
                '<button type="button" class="close" data-dismiss="alert" aria-label="Close">' +
                '<span aria-hidden="true">&times;</span>' +
                '</button>' +
                '</div>';
            
            $('body').append(notification);
            
            setTimeout(function() {
                $('.alert').fadeOut(function() {
                    $(this).remove();
                });
            }, 5000);
        }

        // Process checkout
        function processCheckout() {
            if (!validateCheckoutForm()) {
                return false;
            }

            // Get form data
            var orderData = {
                orderNumber: generateOrderNumber(),
                billing: {
                    name: $('#billing-name').val().trim(),
                    email: $('#billing-email').val().trim(),
                    address: $('#billing-address').val().trim(),
                    phone: $('#billing-phone').val().trim(),
                    notes: $('#billing-notes').val().trim()
                },
                shipping: {
                    name: $('#shipping-name').val().trim() || $('#billing-name').val().trim(),
                    address: $('#shipping-address').val().trim() || $('#billing-address').val().trim(),
                    phone: $('#shipping-phone').val().trim() || $('#billing-phone').val().trim()
                },
                payment: {
                    method: $('input[name="payment-method"]:checked').val(),
                    cardNumber: $('#card-number').val().trim(),
                    cardName: $('#card-name').val().trim(),
                    cardExpiry: $('#card-expiry').val().trim(),
                    cardCvv: $('#card-cvv').val().trim()
                },
                items: getOrderItems(),
                subtotal: getSubtotal(),
                shipping: getShippingCost(),
                total: getTotal()
            };

            // Save order data
            saveOrderData(orderData);

            // Show loading
            showNotification('success', 'Memproses pesanan Anda...');

            // Simulate processing delay
            setTimeout(function() {
                // Redirect to confirmation page
                window.location.href = 'order-confirmation.html';
            }, 1500);

            return false;
        }

        // Get order items from the page
        function getOrderItems() {
            var items = [];
            $('.order-details-body tr').each(function() {
                var $row = $(this);
                var product = $row.find('td:first').text().trim();
                var price = $row.find('td:last').text().trim();
                
                if (product && product !== 'Produk' && price && price !== 'Total') {
                    items.push({
                        name: product,
                        price: price
                    });
                }
            });
            return items;
        }

        // Get subtotal
        function getSubtotal() {
            var subtotalText = $('.checkout-details tr:first td:last').text().trim();
            return subtotalText;
        }

        // Get shipping cost
        function getShippingCost() {
            var shippingText = $('.checkout-details tr:nth-child(2) td:last').text().trim();
            return shippingText;
        }

        // Get total
        function getTotal() {
            var totalText = $('.checkout-details tr:last td:last').text().trim();
            return totalText;
        }

        // Populate confirmation page
        function populateConfirmationPage() {
            var orderData = getOrderData();
            
            if (!orderData) {
                // If no order data, redirect to checkout
                window.location.href = 'checkout.html';
                return;
            }

            // Set order number
            $('#order-number').text(orderData.orderNumber);

            // Populate order items
            var itemsHtml = '';
            orderData.items.forEach(function(item) {
                itemsHtml += '<tr><td>' + item.name + '</td><td>' + item.price + '</td></tr>';
            });
            $('#order-items').html(itemsHtml);

            // Set totals
            $('#order-subtotal').text(orderData.subtotal);
            $('#order-shipping').text(orderData.shipping);
            $('#order-total').text(orderData.total);

            // Set shipping address
            var shippingHtml = '<p><strong>' + orderData.shipping.name + '</strong></p>' +
                '<p>' + orderData.shipping.address + '</p>' +
                '<p>Telp: ' + orderData.shipping.phone + '</p>';
            $('#shipping-address').html(shippingHtml);

            // Set payment method
            var paymentMethods = {
                'bank-transfer': 'Transfer Bank',
                'credit-card': 'Kartu Kredit',
                'cod': 'Bayar di Tempat (COD)',
                'e-wallet': 'E-Wallet'
            };
            $('#payment-method').html('<p><strong>' + (paymentMethods[orderData.payment.method] || orderData.payment.method) + '</strong></p>');

            // Clear order data after displaying
            localStorage.removeItem('orderData');
        }

        // Initialize checkout page
        if ($('.checkout-section').length > 0 && !$('.order-confirmation-wrap').length) {
            // Handle confirm order button
            $('#confirm-order-btn, .boxed-btn').on('click', function(e) {
                e.preventDefault();
                processCheckout();
            });
        }

        // Initialize confirmation page
        if ($('.order-confirmation-wrap').length > 0) {
            populateConfirmationPage();
        }

        // Copy billing to shipping
        $('#copy-billing').on('change', function() {
            if ($(this).is(':checked')) {
                $('#shipping-name').val($('#billing-name').val());
                $('#shipping-address').val($('#billing-address').val());
                $('#shipping-phone').val($('#billing-phone').val());
            }
        });

        // Show/hide card details based on payment method
        $('input[name="payment-method"]').on('change', function() {
            if ($(this).val() === 'credit-card') {
                $('#card-details').slideDown();
            } else {
                $('#card-details').slideUp();
            }
        });

        // Format card number
        $('#card-number').on('input', function() {
            var value = $(this).val().replace(/\s/g, '');
            var formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            $(this).val(formattedValue);
        });

        // Format card expiry
        $('#card-expiry').on('input', function() {
            var value = $(this).val().replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            $(this).val(value);
        });

        // Only allow numbers for CVV
        $('#card-cvv').on('input', function() {
            $(this).val($(this).val().replace(/\D/g, ''));
        });

        // Add error styling
        $('input, textarea').on('blur', function() {
            if ($(this).val().trim() === '' && $(this).prop('required')) {
                $(this).addClass('error');
            } else {
                $(this).removeClass('error');
            }
        });

    });

})(jQuery);

