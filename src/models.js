(() => {
  const builders = {
    avenue:window.buildAvenueOfStars,rosewood:window.buildRosewood,regent:window.buildRegent,
    oldbank:window.buildOldBank,ckcentre:window.buildCKCentre,landmark:window.buildLandmark,
    central:window.buildCentralDistrict,
    tst:window.buildTstDistrict,hkmoa:window.buildArtMuseum,peninsula:window.buildPeninsula,boc:window.buildBankOfChina,hsbc:window.buildHsbcMain,hkcec:window.buildHKCECWaterfrontWing,
    clock:window.buildTsimShaTsuiClockTower,mplus:window.buildMPlusMuseum,donki:window.buildPearlCityDonki,
    bc:window.buildBroadwayCinematheque,ifc:window.buildTwoIFC,victoria:window.buildVictoriaTennis,
    tko:window.buildTkoSouthBridge,k11:window.buildK11Musea,mandarin:window.buildMandarinOriental,
    kaitak:window.buildKaiTakStadium,coliseum:window.buildHongKongColiseum,space:window.buildHongKongSpaceMuseum,
    cultural:window.buildHongKongCulturalCentre,xiqu:window.buildXiquCentre,palace:window.buildHongKongPalaceMuseum,
    icc:window.buildInternationalCommerceCentre,peak:window.buildPeakTower,taikwun:window.buildTaiKwun,
    hku:window.buildHKUMain,wheel:window.buildObservationWheel,wts:window.buildWongTaiSin,mhh:window.buildMeiHoHouse,
    tian:window.buildTianTanBuddha,taio:window.buildTaiO,cm:window.buildCentralMarket,heritage:window.buildHeritage1881,
    lippo:window.buildLippoCentre,western:window.buildWesternMarket,choi:window.buildChoiHung,tsingma:window.buildTsingMa,nanlian:window.buildNanLianGarden,ferry:window.buildStarFerryPier,hopewell:window.buildHopewellCentre,
    "jardine":window.buildJardine,
    plaza:window.buildPlaza,
    cfa:window.buildCfa,
    exchange:window.buildExchange
  };
  window.buildHongKongLandmark = (id, detail) => {
    const result = builders[id](detail);
    result.name=id;
    return result;
  };
})();
