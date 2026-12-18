/* CONFIGURAÇÃO DO FUNIL REIKI (edite só este arquivo) */
window.CFG = {
  // Para onde a pessoa vai quando já viu a oferta ou recusou tudo
  // Página de obrigado (depois de recusar tudo ou de comprar)
  ACCESS_URL: "/acesso",
  // Área de membros: quem volta ao upsell/downsell depois vai direto para cá
  MEMBERS_URL: "/membros/",
  // Checkouts Pix/cartão normal
  CHECKOUT_UPSELL: "https://checkout.payt.com.br/5c708d0f58322beafabcd7d3925ad3af",
  CHECKOUT_DOWNSELL: "https://checkout.payt.com.br/826fdf21b97dfe53ed03ba9deefe2fb7",
  // Segundo do vídeo em que o preço é falado e o botão aparece (upsell: VSL pronta, preço aos 3:34)
  REVEAL_UPSELL: 214,
  REVEAL_DOWNSELL: 0
};

/* CARTPANDA (loja guiasdaamanda, Mercado Pago): quem chega com ?cp=1 (vindo da Cartpanda)
   fica marcado neste navegador e os botões de compra levam aos checkouts da Cartpanda.
   No checkout os dados dela já vêm preenchidos e o Pix já vem marcado: é só gerar o QR Code. */
(function () {
  var C = window.CFG, K = 'reiki_cp';
  var CP = {
    CHECKOUT_UPSELL: "https://guiasdaamanda.mycartpanda.com/checkout/215331916:1",
    CHECKOUT_DOWNSELL: "https://guiasdaamanda.mycartpanda.com/checkout/215331917:1"
  };
  var on = false;
  try {
    if (/[?&]cp=1/.test(location.search)) localStorage.setItem(K, '1');
    if (/[?&]cp=0/.test(location.search)) localStorage.removeItem(K);
    on = localStorage.getItem(K) === '1';
  } catch (e) { on = /[?&]cp=1/.test(location.search); }
  if (on) { C.CHECKOUT_UPSELL = CP.CHECKOUT_UPSELL; C.CHECKOUT_DOWNSELL = CP.CHECKOUT_DOWNSELL; C.CP = true; }
})();
