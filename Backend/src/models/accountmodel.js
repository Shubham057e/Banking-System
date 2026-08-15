const mongoose = require("mongoose");
const ledgerModel = require("../models/ledgermodel.js")

const accountSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",// it should be name of userModel
        required: [true, "Account must be associated with a user"],
        index: true // optmize finding speed of user
    },
    status: {
        type: String,
        enum: {
            values: ["ACTIVE", "FROZEN", "CLOSED"],
            message: "Status can be either ACTIVE, FROZEN or CLOSED",
        },
        default: "ACTIVE"
    },
    currency: {
        type: String,
        required: [true, "Currency is required for creating an account"],
        default: "INR"
    }
}, {
    timestamps: true
})

//For finding user on the basis of user index and status
accountSchema.index({ user: 1, status: 1 })// compound index

accountSchema.methods.getBalance = async function (req, res) {
    const balanceData = await ledgerModel.aggregate([
        { $match: { account: this._id } },
        {
            $group: {
                _id: null,
                totalDebit: {
                    $sum: {
                        $cond: [
                            { $eq: ["$type", "DEBIT"] },
                            "$amount",
                            0
                        ]
                    }
                },

                totalCredit: {
                    $sum: {
                        $cond: [
                            { $eq: ["$type", "CREDIT"] },
                            "$amount",
                            0
                        ]
                    }
                }

            }
        },
        {
            $project: {
                _id: 0,
                balance: {$subtract: ["$totalCredit", "$totalDebit"]}
            }
        }
    ])

    if(balanceData.length === 0){
        return 0;
    }

    return balanceData[ 0 ].balance
}

module.exports = mongoose.model("accountModel", accountSchema);