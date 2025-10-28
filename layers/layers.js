var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            //'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleMaps_1 = new ol.layer.Tile({
            'title': 'Google Maps',
            //'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_ERAsDistrict_2 = new ol.format.GeoJSON();
var features_ERAsDistrict_2 = format_ERAsDistrict_2.readFeatures(json_ERAsDistrict_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ERAsDistrict_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ERAsDistrict_2.addFeatures(features_ERAsDistrict_2);
var lyr_ERAsDistrict_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ERAsDistrict_2, 
                style: style_ERAsDistrict_2,
                popuplayertitle: "ERA's District",
                interactive: true,
                title: '<img src="styles/legend/ERAsDistrict_2.png" /> ERA\'s District'
            });
var format_Divided_Multipart_Roads_3 = new ol.format.GeoJSON();
var features_Divided_Multipart_Roads_3 = format_Divided_Multipart_Roads_3.readFeatures(json_Divided_Multipart_Roads_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Divided_Multipart_Roads_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Divided_Multipart_Roads_3.addFeatures(features_Divided_Multipart_Roads_3);
var lyr_Divided_Multipart_Roads_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Divided_Multipart_Roads_3, 
                style: style_Divided_Multipart_Roads_3,
                popuplayertitle: "Divided_Multipart_Roads",
                interactive: true,
    title: 'Divided_Multipart_Roads<br />\
    <img src="styles/legend/Divided_Multipart_Roads_3_0.png" /> <br />\
    <img src="styles/legend/Divided_Multipart_Roads_3_1.png" /> Divided<br />\
    <img src="styles/legend/Divided_Multipart_Roads_3_2.png" /> Not divided<br />'
        });
var group_MultiBranchRoadsResegmentation = new ol.layer.Group({
                                layers: [lyr_ERAsDistrict_2,lyr_Divided_Multipart_Roads_3,],
                                fold: "open",
                                title: "Multi/Branch Roads Re-segmentation"});

lyr_GoogleSatellite_0.setVisible(true);lyr_GoogleMaps_1.setVisible(true);lyr_ERAsDistrict_2.setVisible(true);lyr_Divided_Multipart_Roads_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_GoogleMaps_1,group_MultiBranchRoadsResegmentation];
lyr_ERAsDistrict_2.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'OBJECTID': 'OBJECTID', 'DISTRICTS_': 'DISTRICTS_', 'Area_Km2': 'Area_Km2', 'Shape_Leng': 'Shape_Leng', 'Asphalt_Km': 'Asphalt_Km', 'Gravel_Km': 'Gravel_Km', 'Total': 'Total', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_Divided_Multipart_Roads_3.set('fieldAliases', {'RFC_Class': 'RFC_Class', 'RFC_ID': 'RFC_ID', 'Road_Name': 'Road_Name', 'Asphalt': 'Asphalt', 'Gravel': 'Gravel', 'Total': 'Total', 'District': 'District', 'Remark': 'Remark', });
lyr_ERAsDistrict_2.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'OBJECTID': 'TextEdit', 'DISTRICTS_': 'TextEdit', 'Area_Km2': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Asphalt_Km': 'TextEdit', 'Gravel_Km': 'TextEdit', 'Total': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Divided_Multipart_Roads_3.set('fieldImages', {'RFC_Class': 'TextEdit', 'RFC_ID': 'TextEdit', 'Road_Name': 'TextEdit', 'Asphalt': 'TextEdit', 'Gravel': 'TextEdit', 'Total': 'TextEdit', 'District': 'TextEdit', 'Remark': 'TextEdit', });
lyr_ERAsDistrict_2.set('fieldLabels', {'OBJECTID_1': 'no label', 'OBJECTID': 'no label', 'DISTRICTS_': 'inline label - always visible', 'Area_Km2': 'no label', 'Shape_Leng': 'no label', 'Asphalt_Km': 'no label', 'Gravel_Km': 'no label', 'Total': 'no label', 'Shape_Le_1': 'no label', 'Shape_Area': 'no label', });
lyr_Divided_Multipart_Roads_3.set('fieldLabels', {'RFC_Class': 'hidden field', 'RFC_ID': 'no label', 'Road_Name': 'inline label - always visible', 'Asphalt': 'inline label - always visible', 'Gravel': 'inline label - always visible', 'Total': 'inline label - always visible', 'District': 'inline label - always visible', 'Remark': 'inline label - always visible', });
lyr_Divided_Multipart_Roads_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});