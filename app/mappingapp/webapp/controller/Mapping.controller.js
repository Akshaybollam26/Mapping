sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (
    Controller,
    JSONModel,
    MessageToast,
    MessageBox
) {
    "use strict";

    return Controller.extend("mappingapp.controller.Mapping", {

        onInit: async function () {

            var oLocalModel = new JSONModel({
                MappingA: []
            });

            this.getView().setModel(oLocalModel, "local");

            await this.loadData();
        },

        loadData: async function () {

            try {

                const oModel = this.getView().getModel();

                const oBinding = oModel.bindList("/MappingA");

                const aContexts =
                    await oBinding.requestContexts(0, 1000);

                const aData = aContexts.map(function (oContext) {

                    return {
                        ...oContext.getObject(),
                        isNew: false
                    };

                });

                this.getView()
                    .getModel("local")
                    .setProperty("/MappingA", aData);

            } catch (oError) {

                console.error(oError);

                MessageBox.error("Error loading data");
            }
        },

        onAddRow: function () {

            var oLocalModel =
                this.getView().getModel("local");

            var aRows =
                oLocalModel.getProperty("/MappingA") || [];

            aRows.push({
                factoryNumber: "",
                locFr: "",
                locfrType: "",
                locTo: "",
                loctoType: "",
                isNew: true
            });

            oLocalModel.setProperty(
                "/MappingA",
                aRows
            );

            oLocalModel.refresh(true);
        },

        onCreateRow: async function (oEvent) {

            try {

                const oContext =
                    oEvent.getSource()
                        .getBindingContext("local");

                const oRow =
                    oContext.getObject();

                const oModel =
                    this.getView().getModel();

                const oAction =
                    oModel.bindContext(
                        "/createMapping(...)"
                    );

                oAction.setParameter(
                    "factoryNumber",
                    oRow.factoryNumber
                );

                oAction.setParameter(
                    "locFr",
                    oRow.locFr
                );

                oAction.setParameter(
                    "locfrType",
                    oRow.locfrType
                );

                oAction.setParameter(
                    "locTo",
                    oRow.locTo
                );

                oAction.setParameter(
                    "loctoType",
                    oRow.loctoType
                );

                await oAction.execute();

                MessageToast.show(
                    "Record created successfully"
                );

                await this.loadData();

            } catch (oError) {

                console.error(oError);

                MessageBox.error(
                    oError.message || "Create failed"
                );
            }
        }

    });
});