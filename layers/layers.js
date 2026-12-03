var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_SHPKecMalang_1 = new ol.format.GeoJSON();
var features_SHPKecMalang_1 = format_SHPKecMalang_1.readFeatures(json_SHPKecMalang_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SHPKecMalang_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SHPKecMalang_1.addFeatures(features_SHPKecMalang_1);
var lyr_SHPKecMalang_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SHPKecMalang_1, 
                style: style_SHPKecMalang_1,
                popuplayertitle: 'SHP Kec Malang',
                interactive: false,
                title: '<img src="styles/legend/SHPKecMalang_1.png" /> SHP Kec Malang'
            });
var format_PetaRuteLokasiKerjaKonvaktorKotaMalang_2 = new ol.format.GeoJSON();
var features_PetaRuteLokasiKerjaKonvaktorKotaMalang_2 = format_PetaRuteLokasiKerjaKonvaktorKotaMalang_2.readFeatures(json_PetaRuteLokasiKerjaKonvaktorKotaMalang_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PetaRuteLokasiKerjaKonvaktorKotaMalang_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PetaRuteLokasiKerjaKonvaktorKotaMalang_2.addFeatures(features_PetaRuteLokasiKerjaKonvaktorKotaMalang_2);
var lyr_PetaRuteLokasiKerjaKonvaktorKotaMalang_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PetaRuteLokasiKerjaKonvaktorKotaMalang_2, 
                style: style_PetaRuteLokasiKerjaKonvaktorKotaMalang_2,
                popuplayertitle: 'Peta Rute Lokasi Kerja Konvaktor Kota Malang ',
                interactive: true,
    title: 'Peta Rute Lokasi Kerja Konvaktor Kota Malang <br />\
    <img src="styles/legend/PetaRuteLokasiKerjaKonvaktorKotaMalang_2_0.png" /> Jl.Ahmad Yani Utara dan Jl.Simpang Panji Suroso (Terminal Arjosari)<br />\
    <img src="styles/legend/PetaRuteLokasiKerjaKonvaktorKotaMalang_2_1.png" /> Jl.Asahan (Lapas Kelas 1 Lowokwaru)<br />\
    <img src="styles/legend/PetaRuteLokasiKerjaKonvaktorKotaMalang_2_2.png" /> Jl.Besar Ijen dan Jl.Semeru<br />\
    <img src="styles/legend/PetaRuteLokasiKerjaKonvaktorKotaMalang_2_3.png" /> Jl.Cianjur<br />\
    <img src="styles/legend/PetaRuteLokasiKerjaKonvaktorKotaMalang_2_4.png" /> Jl.Dokter Wahidin<br />\
    <img src="styles/legend/PetaRuteLokasiKerjaKonvaktorKotaMalang_2_5.png" /> Jl.Jakarta, Jl.Bandung, dan Jl.Bogor<br />\
    <img src="styles/legend/PetaRuteLokasiKerjaKonvaktorKotaMalang_2_6.png" /> Jl.Kolonel Sugiono dan Jl.Raya Gadang<br />\
    <img src="styles/legend/PetaRuteLokasiKerjaKonvaktorKotaMalang_2_7.png" /> Jl.Muharto<br />\
    <img src="styles/legend/PetaRuteLokasiKerjaKonvaktorKotaMalang_2_8.png" /> Jl.Rajasa<br />\
    <img src="styles/legend/PetaRuteLokasiKerjaKonvaktorKotaMalang_2_9.png" /> Jl.Raya Langsep<br />\
    <img src="styles/legend/PetaRuteLokasiKerjaKonvaktorKotaMalang_2_10.png" /> Jl.S.Supriadi dan Jl. Satsui Tubun<br />\
    <img src="styles/legend/PetaRuteLokasiKerjaKonvaktorKotaMalang_2_11.png" /> Jl.Soekarno Hatta<br />\
    <img src="styles/legend/PetaRuteLokasiKerjaKonvaktorKotaMalang_2_12.png" /> Jl.Sulawesi - Jl.Merdeka Barat<br />\
    <img src="styles/legend/PetaRuteLokasiKerjaKonvaktorKotaMalang_2_13.png" /> Jl.Tugu, Jl.Gajah Mada, dan Jl.Trunojoyo<br />\
    <img src="styles/legend/PetaRuteLokasiKerjaKonvaktorKotaMalang_2_14.png" /> Kelurahan Bunulrejo<br />\
    <img src="styles/legend/PetaRuteLokasiKerjaKonvaktorKotaMalang_2_15.png" /> Kelurahan Sawojajar<br />' });

lyr_GoogleRoad_0.setVisible(true);lyr_SHPKecMalang_1.setVisible(true);lyr_PetaRuteLokasiKerjaKonvaktorKotaMalang_2.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_SHPKecMalang_1,lyr_PetaRuteLokasiKerjaKonvaktorKotaMalang_2];
lyr_SHPKecMalang_1.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'luas': 'luas', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_PetaRuteLokasiKerjaKonvaktorKotaMalang_2.set('fieldAliases', {'Id': 'Id', 'Nama': 'Nama', 'Pengemudi': 'Pengemudi', 'Lokasi_Krj': 'Lokasi_Krj', 'Wilayah': 'Wilayah', 'Pelayanan': 'Pelayanan', 'Jarak_tmph': 'Jarak_tmph', });
lyr_SHPKecMalang_1.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'luas': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_PetaRuteLokasiKerjaKonvaktorKotaMalang_2.set('fieldImages', {'Id': 'Range', 'Nama': 'TextEdit', 'Pengemudi': 'TextEdit', 'Lokasi_Krj': 'TextEdit', 'Wilayah': 'TextEdit', 'Pelayanan': 'TextEdit', 'Jarak_tmph': 'TextEdit', });
lyr_SHPKecMalang_1.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'luas': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_PetaRuteLokasiKerjaKonvaktorKotaMalang_2.set('fieldLabels', {'Id': 'hidden field', 'Nama': 'inline label - always visible', 'Pengemudi': 'inline label - always visible', 'Lokasi_Krj': 'inline label - always visible', 'Wilayah': 'inline label - always visible', 'Pelayanan': 'inline label - always visible', 'Jarak_tmph': 'inline label - always visible', });
lyr_PetaRuteLokasiKerjaKonvaktorKotaMalang_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});