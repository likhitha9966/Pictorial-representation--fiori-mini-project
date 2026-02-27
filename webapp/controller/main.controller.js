sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/viz/ui5/data/FlattenedDataset",
    "sap/viz/ui5/controls/common/feeds/FeedItem"
], function (Controller, FlattenedDataset, FeedItem) {
    "use strict";

    return Controller.extend("sales.dashboard.project4.controller.main", {

        onInit: function () {

            var oModel = this.getView().getModel();

            this._createChart("idColumn", "column", oModel, false, "Column Chart");
            this._createChart("idBar", "bar", oModel, false, "Bar Chart");
            this._createChart("idLine", "line", oModel, false, "Line Chart");
            this._createChart("idPie", "pie", oModel, true, "Pie Chart");
            this._createChart("idDonut", "donut", oModel, true, "Donut Chart");
        },

        _createChart: function (sId, sType, oModel, bPie, sTitle) {

            var oViz = this.byId(sId);
            oViz.setVizType(sType);

            var oDataset = new FlattenedDataset({
                dimensions: [{
                    name: "Product",
                    value: "{ProductName}"
                }],
                measures: [{
                    name: "Sales",
                    value: "{ProductSales}"
                }],
                data: {
                    path: "/Sales_by_Categories"
                }
            });

            oViz.setDataset(oDataset);
            oViz.setModel(oModel);

            // Set Custom Title (Replaces "Title of Chart")
            oViz.setVizProperties({
                title: {
                    visible: true,
                    text: sTitle
                }
            });

            if (bPie) {
                oViz.addFeed(new FeedItem({
                    uid: "size",
                    type: "Measure",
                    values: ["Sales"]
                }));

                oViz.addFeed(new FeedItem({
                    uid: "color",
                    type: "Dimension",
                    values: ["Product"]
                }));
            } else {
                oViz.addFeed(new FeedItem({
                    uid: "valueAxis",
                    type: "Measure",
                    values: ["Sales"]
                }));

                oViz.addFeed(new FeedItem({
                    uid: "categoryAxis",
                    type: "Dimension",
                    values: ["Product"]
                }));
            }
        }

    });
});
