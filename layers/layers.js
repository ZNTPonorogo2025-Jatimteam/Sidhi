var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleMaps_1 = new ol.layer.Tile({
            'title': 'Google Maps',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_2 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Sidhi_3 = new ol.format.GeoJSON();
var features_Sidhi_3 = format_Sidhi_3.readFeatures(json_Sidhi_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sidhi_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sidhi_3.addFeatures(features_Sidhi_3);
var lyr_Sidhi_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sidhi_3, 
                style: style_Sidhi_3,
                popuplayertitle: 'Sidhi',
                interactive: true,
    title: 'Sidhi<br />\
    <img src="styles/legend/Sidhi_3_0.png" /> 1<br />\
    <img src="styles/legend/Sidhi_3_1.png" /> 2<br />\
    <img src="styles/legend/Sidhi_3_2.png" /> 3<br />\
    <img src="styles/legend/Sidhi_3_3.png" /> 4<br />\
    <img src="styles/legend/Sidhi_3_4.png" /> 5<br />\
    <img src="styles/legend/Sidhi_3_5.png" /> 6<br />\
    <img src="styles/legend/Sidhi_3_6.png" /> 7<br />\
    <img src="styles/legend/Sidhi_3_7.png" /> 8<br />\
    <img src="styles/legend/Sidhi_3_8.png" /> 9<br />\
    <img src="styles/legend/Sidhi_3_9.png" /> 10<br />\
    <img src="styles/legend/Sidhi_3_10.png" /> 11<br />\
    <img src="styles/legend/Sidhi_3_11.png" /> 12<br />\
    <img src="styles/legend/Sidhi_3_12.png" /> 13<br />\
    <img src="styles/legend/Sidhi_3_13.png" /> 14<br />\
    <img src="styles/legend/Sidhi_3_14.png" /> 15<br />\
    <img src="styles/legend/Sidhi_3_15.png" /> 16<br />\
    <img src="styles/legend/Sidhi_3_16.png" /> 17<br />\
    <img src="styles/legend/Sidhi_3_17.png" /> 18<br />\
    <img src="styles/legend/Sidhi_3_18.png" /> 19<br />\
    <img src="styles/legend/Sidhi_3_19.png" /> 20<br />\
    <img src="styles/legend/Sidhi_3_20.png" /> 21<br />\
    <img src="styles/legend/Sidhi_3_21.png" /> 22<br />\
    <img src="styles/legend/Sidhi_3_22.png" /> 23<br />\
    <img src="styles/legend/Sidhi_3_23.png" /> 24<br />\
    <img src="styles/legend/Sidhi_3_24.png" /> 25<br />\
    <img src="styles/legend/Sidhi_3_25.png" /> 26<br />\
    <img src="styles/legend/Sidhi_3_26.png" /> 27<br />\
    <img src="styles/legend/Sidhi_3_27.png" /> 28<br />\
    <img src="styles/legend/Sidhi_3_28.png" /> 29<br />\
    <img src="styles/legend/Sidhi_3_29.png" /> 30<br />\
    <img src="styles/legend/Sidhi_3_30.png" /> 31<br />\
    <img src="styles/legend/Sidhi_3_31.png" /> 32<br />\
    <img src="styles/legend/Sidhi_3_32.png" /> 33<br />\
    <img src="styles/legend/Sidhi_3_33.png" /> 34<br />\
    <img src="styles/legend/Sidhi_3_34.png" /> 35<br />\
    <img src="styles/legend/Sidhi_3_35.png" /> 36<br />\
    <img src="styles/legend/Sidhi_3_36.png" /> 37<br />\
    <img src="styles/legend/Sidhi_3_37.png" /> 38<br />\
    <img src="styles/legend/Sidhi_3_38.png" /> 39<br />\
    <img src="styles/legend/Sidhi_3_39.png" /> 40<br />\
    <img src="styles/legend/Sidhi_3_40.png" /> 41<br />\
    <img src="styles/legend/Sidhi_3_41.png" /> 42<br />\
    <img src="styles/legend/Sidhi_3_42.png" /> 43<br />\
    <img src="styles/legend/Sidhi_3_43.png" /> 44<br />\
    <img src="styles/legend/Sidhi_3_44.png" /> 45<br />\
    <img src="styles/legend/Sidhi_3_45.png" /> 46<br />\
    <img src="styles/legend/Sidhi_3_46.png" /> 47<br />\
    <img src="styles/legend/Sidhi_3_47.png" /> 48<br />\
    <img src="styles/legend/Sidhi_3_48.png" /> 49<br />\
    <img src="styles/legend/Sidhi_3_49.png" /> 50<br />\
    <img src="styles/legend/Sidhi_3_50.png" /> 51<br />\
    <img src="styles/legend/Sidhi_3_51.png" /> 52<br />\
    <img src="styles/legend/Sidhi_3_52.png" /> 53<br />\
    <img src="styles/legend/Sidhi_3_53.png" /> 54<br />' });
var format_Jalan_KabupatenPonorogo_4 = new ol.format.GeoJSON();
var features_Jalan_KabupatenPonorogo_4 = format_Jalan_KabupatenPonorogo_4.readFeatures(json_Jalan_KabupatenPonorogo_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_KabupatenPonorogo_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_KabupatenPonorogo_4.addFeatures(features_Jalan_KabupatenPonorogo_4);
var lyr_Jalan_KabupatenPonorogo_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_KabupatenPonorogo_4, 
                style: style_Jalan_KabupatenPonorogo_4,
                popuplayertitle: 'Jalan_Kabupaten Ponorogo',
                interactive: false,
    title: 'Jalan_Kabupaten Ponorogo<br />\
    <img src="styles/legend/Jalan_KabupatenPonorogo_4_0.png" /> Jalan Arteri<br />\
    <img src="styles/legend/Jalan_KabupatenPonorogo_4_1.png" /> Jalan Kolektor<br />\
    <img src="styles/legend/Jalan_KabupatenPonorogo_4_2.png" /> Jalan Lokal<br />\
    <img src="styles/legend/Jalan_KabupatenPonorogo_4_3.png" /> Jalan Lain<br />\
    <img src="styles/legend/Jalan_KabupatenPonorogo_4_4.png" /> Jalan Setapak<br />' });
var format_Titik_Pendukung_Ponorogo_Sidhi_5 = new ol.format.GeoJSON();
var features_Titik_Pendukung_Ponorogo_Sidhi_5 = format_Titik_Pendukung_Ponorogo_Sidhi_5.readFeatures(json_Titik_Pendukung_Ponorogo_Sidhi_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Titik_Pendukung_Ponorogo_Sidhi_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Titik_Pendukung_Ponorogo_Sidhi_5.addFeatures(features_Titik_Pendukung_Ponorogo_Sidhi_5);
var lyr_Titik_Pendukung_Ponorogo_Sidhi_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Titik_Pendukung_Ponorogo_Sidhi_5, 
                style: style_Titik_Pendukung_Ponorogo_Sidhi_5,
                popuplayertitle: 'Titik_Pendukung_Ponorogo_Sidhi',
                interactive: true,
                title: '<img src="styles/legend/Titik_Pendukung_Ponorogo_Sidhi_5.png" /> Titik_Pendukung_Ponorogo_Sidhi'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_GoogleMaps_1.setVisible(true);lyr_GoogleSatellite_2.setVisible(true);lyr_Sidhi_3.setVisible(true);lyr_Jalan_KabupatenPonorogo_4.setVisible(true);lyr_Titik_Pendukung_Ponorogo_Sidhi_5.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GoogleMaps_1,lyr_GoogleSatellite_2,lyr_Sidhi_3,lyr_Jalan_KabupatenPonorogo_4,lyr_Titik_Pendukung_Ponorogo_Sidhi_5];
lyr_Sidhi_3.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'OBJECTID_2': 'OBJECTID_2', 'OBJECTID': 'OBJECTID', 'OBJECTID_3': 'OBJECTID_3', 'JENIS_ZONA': 'JENIS_ZONA', 'NOZN': 'NOZN', 'PENGGUNAAN': 'PENGGUNAAN', 'SMPBKREL': 'SMPBKREL', 'SMPBAKU': 'SMPBAKU', 'NILAIZN': 'NILAIZN', 'JMLSMPL': 'JMLSMPL', 'NILMIN': 'NILMIN', 'NILMAKS': 'NILMAKS', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'THNNILAI': 'THNNILAI', 'cluster': 'cluster', 'JNSZN': 'JNSZN', 'Luas_M2': 'Luas_M2', 'HISTZONE': 'HISTZONE', 'Shape_Leng': 'Shape_Leng', 'Kode': 'Kode', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Le_2': 'Shape_Le_2', 'Shape_Area': 'Shape_Area', 'Surveyor': 'Surveyor', 'legenda': 'legenda', });
lyr_Jalan_KabupatenPonorogo_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'GLOBALID': 'GLOBALID', 'SHAPE.LEN': 'SHAPE.LEN', 'layer': 'layer', 'path': 'path', });
lyr_Titik_Pendukung_Ponorogo_Sidhi_5.set('fieldAliases', {'No_Urut_En': 'No_Urut_En', 'Kode_Titik': 'Kode_Titik', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'XTM': 'XTM', 'YTM': 'YTM', 'Status_Kep': 'Status_Kep', 'Jenis_Data': 'Jenis_Data', 'Tanggal_Pe': 'Tanggal_Pe', 'Harga': 'Harga', 'Luas_tanah': 'Luas_tanah', 'Penggunaan': 'Penggunaan', 'Luas_Bangu': 'Luas_Bangu', 'Tahun_Pemb': 'Tahun_Pemb', 'Tahun_Reno': 'Tahun_Reno', });
lyr_Sidhi_3.set('fieldImages', {'OBJECTID_1': 'Range', 'OBJECTID_2': 'Range', 'OBJECTID': 'TextEdit', 'OBJECTID_3': 'TextEdit', 'JENIS_ZONA': 'TextEdit', 'NOZN': 'TextEdit', 'PENGGUNAAN': 'TextEdit', 'SMPBKREL': 'TextEdit', 'SMPBAKU': 'TextEdit', 'NILAIZN': 'TextEdit', 'JMLSMPL': 'TextEdit', 'NILMIN': 'TextEdit', 'NILMAKS': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'THNNILAI': 'TextEdit', 'cluster': 'TextEdit', 'JNSZN': 'Range', 'Luas_M2': 'TextEdit', 'HISTZONE': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Kode': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Le_2': 'TextEdit', 'Shape_Area': 'TextEdit', 'Surveyor': 'TextEdit', 'legenda': 'TextEdit', });
lyr_Jalan_KabupatenPonorogo_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMRJL': 'TextEdit', 'KONRJL': 'TextEdit', 'MATRJL': 'TextEdit', 'FGSRJL': 'TextEdit', 'UTKRJL': 'TextEdit', 'TOLRJL': 'TextEdit', 'WLYRJL': 'TextEdit', 'AUTRJL': 'TextEdit', 'KLSRJL': 'TextEdit', 'SPCRJL': 'TextEdit', 'JPARJL': 'TextEdit', 'ARHRJL': 'TextEdit', 'STARJL': 'TextEdit', 'KLLRJL': 'TextEdit', 'MEDRJL': 'TextEdit', 'LOCRJL': 'TextEdit', 'JARRJL': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'GLOBALID': 'TextEdit', 'SHAPE.LEN': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_Titik_Pendukung_Ponorogo_Sidhi_5.set('fieldImages', {'No_Urut_En': 'TextEdit', 'Kode_Titik': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', 'XTM': 'TextEdit', 'YTM': 'TextEdit', 'Status_Kep': 'TextEdit', 'Jenis_Data': 'TextEdit', 'Tanggal_Pe': 'TextEdit', 'Harga': 'TextEdit', 'Luas_tanah': 'TextEdit', 'Penggunaan': 'TextEdit', 'Luas_Bangu': 'TextEdit', 'Tahun_Pemb': 'TextEdit', 'Tahun_Reno': 'TextEdit', });
lyr_Sidhi_3.set('fieldLabels', {'OBJECTID_1': 'hidden field', 'OBJECTID_2': 'hidden field', 'OBJECTID': 'hidden field', 'OBJECTID_3': 'hidden field', 'JENIS_ZONA': 'inline label - always visible', 'NOZN': 'header label - always visible', 'PENGGUNAAN': 'inline label - always visible', 'SMPBKREL': 'hidden field', 'SMPBAKU': 'hidden field', 'NILAIZN': 'hidden field', 'JMLSMPL': 'hidden field', 'NILMIN': 'hidden field', 'NILMAKS': 'hidden field', 'WADMKK': 'hidden field', 'WADMPR': 'hidden field', 'THNNILAI': 'hidden field', 'cluster': 'hidden field', 'JNSZN': 'inline label - always visible', 'Luas_M2': 'inline label - always visible', 'HISTZONE': 'hidden field', 'Shape_Leng': 'hidden field', 'Kode': 'hidden field', 'Shape_Le_1': 'hidden field', 'Shape_Le_2': 'hidden field', 'Shape_Area': 'hidden field', 'Surveyor': 'inline label - always visible', 'legenda': 'inline label - always visible', });
lyr_Jalan_KabupatenPonorogo_4.set('fieldLabels', {'OBJECTID': 'no label', 'NAMRJL': 'no label', 'KONRJL': 'no label', 'MATRJL': 'no label', 'FGSRJL': 'no label', 'UTKRJL': 'no label', 'TOLRJL': 'no label', 'WLYRJL': 'no label', 'AUTRJL': 'no label', 'KLSRJL': 'no label', 'SPCRJL': 'no label', 'JPARJL': 'no label', 'ARHRJL': 'no label', 'STARJL': 'no label', 'KLLRJL': 'no label', 'MEDRJL': 'no label', 'LOCRJL': 'no label', 'JARRJL': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'GLOBALID': 'no label', 'SHAPE.LEN': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_Titik_Pendukung_Ponorogo_Sidhi_5.set('fieldLabels', {'No_Urut_En': 'inline label - always visible', 'Kode_Titik': 'inline label - always visible', 'Kecamatan': 'inline label - always visible', 'Kelurahan': 'inline label - always visible', 'XTM': 'inline label - always visible', 'YTM': 'inline label - always visible', 'Status_Kep': 'inline label - always visible', 'Jenis_Data': 'inline label - always visible', 'Tanggal_Pe': 'inline label - always visible', 'Harga': 'inline label - always visible', 'Luas_tanah': 'inline label - always visible', 'Penggunaan': 'inline label - always visible', 'Luas_Bangu': 'inline label - always visible', 'Tahun_Pemb': 'inline label - always visible', 'Tahun_Reno': 'inline label - always visible', });
lyr_Titik_Pendukung_Ponorogo_Sidhi_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});