// Copyright (c) 2026, Ruthra and contributors
// For license information, please see license.txt

frappe.ui.form.on("Data Generator", {
	refresh(frm) {
	    frm.add_custom_button(__("Generate"), () => {
		frappe.call({
		    method: "generate",
		    doc: frm.doc,
		    callback: function(r) { }
		});
	    });
	    frm.add_custom_button(__("Make 100 Sales Invoice"), () => {
		frappe.call({
		    method: "make_100_sales_invoice",
		    doc: frm.doc,
		    callback: function(r) { }
		});
	    });

	},
});
