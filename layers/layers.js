var wms_layers = [];


        var lyr_Carto_0 = new ol.layer.Tile({
            'title': 'Carto',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://basemaps.cartocdn.com/rastertiles/light_nolabels/{z}/{x}/{y}.png?key=cb1_3usm_1_0d7e153a37374395c55bee13'
            })
        });
var format_temakort_Nich1002Folkeskoler_1 = new ol.format.GeoJSON();
var features_temakort_Nich1002Folkeskoler_1 = format_temakort_Nich1002Folkeskoler_1.readFeatures(json_temakort_Nich1002Folkeskoler_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_temakort_Nich1002Folkeskoler_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_temakort_Nich1002Folkeskoler_1.addFeatures(features_temakort_Nich1002Folkeskoler_1);
var lyr_temakort_Nich1002Folkeskoler_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_temakort_Nich1002Folkeskoler_1, 
                style: style_temakort_Nich1002Folkeskoler_1,
                popuplayertitle: 'temakort_Nich1002 — Folkeskoler',
                interactive: true,
                title: '<img src="styles/legend/temakort_Nich1002Folkeskoler_1.png" /> temakort_Nich1002 — Folkeskoler'
            });
var format_Togstationer2Togstationer_2 = new ol.format.GeoJSON();
var features_Togstationer2Togstationer_2 = format_Togstationer2Togstationer_2.readFeatures(json_Togstationer2Togstationer_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Togstationer2Togstationer_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Togstationer2Togstationer_2.addFeatures(features_Togstationer2Togstationer_2);
var lyr_Togstationer2Togstationer_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Togstationer2Togstationer_2, 
                style: style_Togstationer2Togstationer_2,
                popuplayertitle: 'Togstationer (2) — Togstationer',
                interactive: true,
                title: '<img src="styles/legend/Togstationer2Togstationer_2.png" /> Togstationer (2) — Togstationer'
            });

lyr_Carto_0.setVisible(true);lyr_temakort_Nich1002Folkeskoler_1.setVisible(true);lyr_Togstationer2Togstationer_2.setVisible(true);
var layersList = [lyr_Carto_0,lyr_temakort_Nich1002Folkeskoler_1,lyr_Togstationer2Togstationer_2];
lyr_temakort_Nich1002Folkeskoler_1.set('fieldAliases', {'fid': 'fid', 'Skolenavn': 'Skolenavn', 'Adresse': 'Adresse', 'By': 'By', 'Hjemmeside': 'Hjemmeside', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_na': 'display_na', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Togstationer2Togstationer_2.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_temakort_Nich1002Folkeskoler_1.set('fieldImages', {'fid': 'TextEdit', 'Skolenavn': 'TextEdit', 'Adresse': 'TextEdit', 'By': 'TextEdit', 'Hjemmeside': 'TextEdit', 'result_num': 'Hidden', 'osm_id': 'Hidden', 'display_na': 'Hidden', 'category': 'Hidden', 'type': 'Hidden', 'latlong': 'Hidden', });
lyr_Togstationer2Togstationer_2.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_temakort_Nich1002Folkeskoler_1.set('fieldLabels', {'fid': 'no label', 'Skolenavn': 'inline label - always visible', 'Adresse': 'inline label - always visible', 'By': 'inline label - always visible', 'Hjemmeside': 'inline label - always visible', });
lyr_Togstationer2Togstationer_2.set('fieldLabels', {'id': 'no label', 'Name': 'inline label - always visible', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Togstationer2Togstationer_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});