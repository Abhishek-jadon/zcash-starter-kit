
import {
    is_valid_zcash_address,
    get_zcash_address_type,
    normalize_zcash_address,
    get_address_receivers
} from "@elemental-zcash/zaddr_wasm_parser";

import QRCode from "qrcode";

// --------------------------------------------------
// APP SETUP
// --------------------------------------------------

const workspace = document.getElementById("workspace-content");

const lessons = {
    zcash: {
        title: "What is Zcash?",
        description: "Zcash is a decentralized cryptocurrency designed to support transparent and shielded transactions. Its native currency is ZEC."
    },

    privacy: {
        title: "Understanding Shielded Transactions",
        description: "Zcash uses zero-knowledge cryptography to protect information in shielded transactions."
    },

    wallet: {
        title: "Understanding Zcash Wallets",
        description: "A wallet helps you manage ZEC, addresses and transactions. Unified Addresses can support multiple receiver types. Always protect your recovery phrase."
    }
};

function scrollToWorkspace() {
    document.getElementById("workspace").scrollIntoView({
        behavior: "smooth"
    });
}

// --------------------------------------------------
// LEARNING MODULES
// --------------------------------------------------

function showLesson(type) {
    const lesson = lessons[type];

    if (!lesson) return;

    workspace.innerHTML = `
        <span class="tag">LEARNING MODULE</span>
        <h2>${lesson.title}</h2>
        <p style="line-height:1.8">${lesson.description}</p>
        <p style="margin-top:20px;color:#f3b719">
            Keep exploring the Zcash Starter learning center.
        </p>
    `;

    scrollToWorkspace();
}

// --------------------------------------------------
// TOOL NAVIGATION
// --------------------------------------------------

function showTool(type) {

    if (type === "address") {
        workspace.innerHTML = `
            <h2>Address Inspector</h2>
            <p>Validate and identify a Zcash address.</p>

            <input
                id="addressInput"
                placeholder="Enter Zcash address"
                autocomplete="off"
                spellcheck="false"
                style="width:100%;padding:12px;margin:20px 0;
                border-radius:8px;border:1px solid #293650;
                background:#0b1020;color:white"
            >

            <div style="display:flex;gap:12px;flex-wrap:wrap">
                <button onclick="inspectAddress()" class="primary-btn">
                    Inspect Address
                </button>

                <button onclick="clearAddress()" class="primary-btn">
                    Clear
                </button>
            </div>

            <div id="addressResult" style="margin-top:20px"></div>
        `;
    }

    else if (type === "privacy") {
        workspace.innerHTML = `
            <h2>Zcash Privacy Simulator</h2>
            <p>Select a transaction type:</p>

            <select
                id="flow"
                style="padding:12px;margin:15px 0;
                background:#0b1020;color:white"
            >
                <option value="tt">Transparent → Transparent</option>
                <option value="tz">Transparent → Shielded</option>
                <option value="zt">Shielded → Transparent</option>
                <option value="zz">Shielded → Shielded</option>
            </select>

            <button class="primary-btn" onclick="simulatePrivacy()">
                Explain Flow
            </button>

            <div id="privacyResult" style="margin-top:20px"></div>
        `;
    }

    else if (type === "calculator") {
        workspace.innerHTML = `
            <h2>ZEC Calculator</h2>
            <p>Enter ZEC amount and INR per ZEC.</p>

            <input
                id="zecAmount"
                type="number"
                min="0"
                step="any"
                placeholder="ZEC amount"
                style="padding:12px;width:100%;margin:15px 0;
                background:#0b1020;color:white"
            >

            <input
                id="inrRate"
                type="number"
                min="0"
                step="any"
                placeholder="INR per ZEC"
                style="padding:12px;width:100%;margin-bottom:15px;
                background:#0b1020;color:white"
            >

            <button class="primary-btn" onclick="calculateZec()">
                Calculate
            </button>

            <div id="calculatorResult" style="margin-top:20px"></div>
        `;
    }

    else if (type === "payment") {
        workspace.innerHTML = `
            <h2>ZIP-321 Payment Request Builder</h2>
            <p>Create a Zcash payment URI and QR code.</p>

            <div style="margin-top:20px">

                <label for="paymentAddress">
                    <strong>Receiving Zcash Address *</strong>
                </label>

                <input
                    id="paymentAddress"
                    placeholder="Enter your Zcash receiving address"
                    autocomplete="off"
                    spellcheck="false"
                    style="width:100%;padding:12px;margin:10px 0 18px;
                    border-radius:8px;border:1px solid #293650;
                    background:#0b1020;color:white"
                >

                <label for="paymentAmount">
                    <strong>Amount in ZEC (optional)</strong>
                </label>

                <input
                    id="paymentAmount"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="e.g. 0.25"
                    style="width:100%;padding:12px;margin:10px 0 18px;
                    border-radius:8px;border:1px solid #293650;
                    background:#0b1020;color:white"
                >

                <label for="paymentMemo">
                    <strong>Memo (optional, shielded receivers only)</strong>
                </label>

                <textarea
                    id="paymentMemo"
                    maxlength="512"
                    placeholder="Write a payment memo"
                    style="width:100%;min-height:90px;padding:12px;
                    margin:10px 0 18px;border-radius:8px;
                    border:1px solid #293650;
                    background:#0b1020;color:white"
                ></textarea>

                <label for="paymentLabel">
                    <strong>Label (optional)</strong>
                </label>

                <input
                    id="paymentLabel"
                    placeholder="e.g. My Store"
                    style="width:100%;padding:12px;margin:10px 0 18px;
                    border-radius:8px;border:1px solid #293650;
                    background:#0b1020;color:white"
                >

                <label for="paymentMessage">
                    <strong>Message (optional)</strong>
                </label>

                <input
                    id="paymentMessage"
                    placeholder="e.g. Order 1042"
                    style="width:100%;padding:12px;margin:10px 0 18px;
                    border-radius:8px;border:1px solid #293650;
                    background:#0b1020;color:white"
                >

                <button class="primary-btn"
                    onclick="generatePaymentRequest()">
                    Generate Payment Request
                </button>
            </div>

            <div id="paymentResult" style="margin-top:25px"></div>
        `;
    }

    scrollToWorkspace();
}

// --------------------------------------------------
// ADDRESS INSPECTOR
// --------------------------------------------------

async function inspectAddress() {
    const input = document.getElementById("addressInput");
    const result = document.getElementById("addressResult");
    const address = input.value.trim();

    if (!address) {
        result.textContent = "Please enter a Zcash address.";
        return;
    }

    result.textContent = "Checking address...";

    try {
        const isValid = is_valid_zcash_address(address);

        if (!isValid) {
            result.innerHTML = `
                <div style="padding:20px;background:#151f32;
                    border:1px solid #ff7070;border-radius:12px">
                    <h3 style="color:#ff7070">✕ Invalid Zcash Address</h3>
                    <p style="margin-top:12px">
                        The address could not be validated.
                        Check its format and try again.
                    </p>
                </div>
            `;
            return;
        }

        const addressType = get_zcash_address_type(address);
        const normalizedAddress = normalize_zcash_address(address);

        const typeLabels = {
            p2pkh: "Transparent P2PKH",
            p2sh: "Transparent P2SH",
            sapling: "Sapling Shielded Address",
            unified: "Unified Address",
            tex: "TEX Address"
        };

        let receiverHTML = "";

        if (addressType === "unified") {
            const receivers = get_address_receivers(address);

            const receiverNames = {
                p2pkh: "Transparent P2PKH",
                p2sh: "Transparent P2SH",
                sapling: "Sapling",
                orchard: "Orchard",
                tex: "TEX"
            };

            receiverHTML = `
                <h3 style="margin-top:22px">
                    Unified Address Receivers
                </h3>

                <div style="margin-top:12px">
                    ${Object.entries(receivers).map(([key, value]) => `
                        <div style="padding:12px;margin-bottom:8px;
                            background:#0b1020;border-radius:8px">
                            <strong>${receiverNames[key] || key}:</strong>
                            <span style="color:${value ? '#45d49a' : '#aab7d0'}">
                                ${value ? "Available" : "Not included"}
                            </span>
                        </div>
                    `).join("")}
                </div>
            `;
        }

        result.innerHTML = `
            <div style="padding:20px;background:#151f32;
                border:1px solid #293650;border-radius:12px">

                <h3 style="color:#45d49a">
                    ✓ Valid Zcash Address
                </h3>

                <p style="margin-top:15px">
                    <strong>Address type:</strong>
                    ${typeLabels[addressType] || addressType}
                </p>

                <p style="margin-top:12px">
                    <strong>Validation:</strong> Passed
                </p>

                <p style="margin-top:12px">
                    <strong>Normalized address:</strong>
                </p>

                <p style="margin-top:6px;overflow-wrap:anywhere;
                    color:#f3b719">
                    ${normalizedAddress}
                </p>

                ${receiverHTML}

                <p style="margin-top:18px;color:#aab7d0;font-size:13px">
                    Validation is performed locally. No private keys
                    or seed phrases are requested.
                </p>
            </div>
        `;

    } catch (error) {
        console.error("Address inspection error:", error);

        result.textContent =
            "Address inspection failed. Check the browser console.";
    }
}

function clearAddress() {
    document.getElementById("addressInput").value = "";
    document.getElementById("addressResult").innerHTML = "";
}

// --------------------------------------------------
// PRIVACY SIMULATOR
// --------------------------------------------------

function simulatePrivacy() {
    const descriptions = {
        tt: "Transparent to Transparent: Transaction details are publicly visible.",

        tz: "Transparent to Shielded: The transparent input is publicly visible. The shielded output receives the privacy protections of the shielded pool.",

        zt: "Shielded to Transparent: The transparent output details are publicly visible.",

        zz: "Shielded to Shielded: Transaction details are protected by Zcash privacy mechanisms. Some metadata, such as transaction timing and fees, may still be observable."
    };

    const flow = document.getElementById("flow").value;

    document.getElementById("privacyResult").innerHTML = `
        <h3>Transaction Explanation</h3>
        <p style="margin-top:12px;line-height:1.7">
            ${descriptions[flow]}
        </p>
    `;
}

// --------------------------------------------------
// ZEC CALCULATOR
// --------------------------------------------------

function calculateZec() {
    const amountInput = document.getElementById("zecAmount").value;
    const rateInput = document.getElementById("inrRate").value;

    const amount = Number(amountInput);
    const rate = Number(rateInput);

    const result = document.getElementById("calculatorResult");

    if (
        amountInput.trim() === "" ||
        rateInput.trim() === "" ||
        !Number.isFinite(amount) ||
        !Number.isFinite(rate) ||
        amount <= 0 ||
        rate <= 0
    ) {
        result.textContent =
            "Please enter valid positive ZEC amount and INR rate.";
        return;
    }

    const total = amount * rate;

    result.innerHTML = `
        <h3>Estimated Value</h3>
        <h2 style="margin-top:10px">
            ₹${total.toLocaleString("en-IN", {
                maximumFractionDigits: 2
            })}
        </h2>
        <p style="margin-top:10px">
            Based on your manually entered exchange rate.
        </p>
    `;
}

// --------------------------------------------------
// ZIP-321 HELPERS
// --------------------------------------------------

function encodeBase64Url(text) {
    const bytes = new TextEncoder().encode(text);
    let binary = "";

    bytes.forEach(byte => {
        binary += String.fromCharCode(byte);
    });

    return btoa(binary)
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/g, "");
}

function isValidAmount(amount) {
    if (!/^\d+(\.\d{1,8})?$/.test(amount)) {
        return false;
    }

    const value = Number(amount);

    return (
        Number.isFinite(value) &&
        value > 0 &&
        value <= 21000000
    );
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// --------------------------------------------------
// ZIP-321 PAYMENT REQUEST GENERATOR
// --------------------------------------------------

async function generatePaymentRequest() {
    const address = document.getElementById("paymentAddress").value.trim();
    const amount = document.getElementById("paymentAmount").value.trim();
    const memo = document.getElementById("paymentMemo").value;
    const label = document.getElementById("paymentLabel").value.trim();
    const message = document.getElementById("paymentMessage").value.trim();

    const result = document.getElementById("paymentResult");

    result.innerHTML = "";

    if (!address) {
        result.textContent = "Please enter a receiving Zcash address.";
        return;
    }

    try {
        if (!is_valid_zcash_address(address)) {
            result.innerHTML = `
                <p style="color:#ff7070">
                    Invalid Zcash address. Please check and try again.
                </p>
            `;
            return;
        }

        const addressType = get_zcash_address_type(address);

        const supportedTypes = [
            "p2pkh", "p2sh", "sapling", "unified", "tex"
        ];

        if (!supportedTypes.includes(addressType)) {
            result.textContent =
                "This address type is not supported for ZIP-321.";
            return;
        }

        if (amount && !isValidAmount(amount)) {
            result.innerHTML = `
                <p style="color:#ff7070">
                    Enter a valid amount with up to 8 decimal places,
                    greater than zero and no more than 21,000,000 ZEC.
                </p>
            `;
            return;
        }

        let supportsMemo = addressType === "sapling";

        if (addressType === "unified") {
            const receivers = get_address_receivers(address);

            supportsMemo = Boolean(
                receivers.sapling || receivers.orchard
            );
        }

        if (memo && !supportsMemo) {
            result.innerHTML = `
                <p style="color:#ff7070">
                    This address does not contain a supported
                    shielded receiver for memo delivery.
                </p>
            `;
            return;
        }

        const memoBytes = new TextEncoder().encode(memo);

        if (memoBytes.length > 512) {
            result.textContent =
                "Memo exceeds the 512-byte ZIP-321 limit.";
            return;
        }

        const params = [];

        if (amount) {
            params.push(`amount=${amount}`);
        }

        if (memo) {
            params.push(`memo=${encodeBase64Url(memo)}`);
        }

        if (label) {
            params.push(`label=${encodeURIComponent(label)}`);
        }

        if (message) {
            params.push(`message=${encodeURIComponent(message)}`);
        }

        let uri = `zcash:${address}`;

        if (params.length > 0) {
            uri += "?" + params.join("&");
        }

        result.innerHTML = "<h3>Generating your payment request...</h3>";

        const qrDataUrl = await QRCode.toDataURL(uri, {
            errorCorrectionLevel: "M",
            margin: 4,
            width: 280,
            color: {
                dark: "#000000",
                light: "#ffffff"
            }
        });

        result.innerHTML = `
            <div style="padding:22px;background:#151f32;
                border:1px solid #293650;border-radius:12px">

                <h3 style="color:#45d49a">
                    ✓ Payment Request Generated
                </h3>

                <p style="margin-top:12px">
                    <strong>Address type:</strong> ${escapeHTML(addressType)}
                </p>

                <p style="margin-top:12px">
                    <strong>ZIP-321 Payment URI:</strong>
                </p>

                <textarea id="generatedUri" readonly
                    style="width:100%;min-height:100px;padding:12px;
                    margin-top:8px;background:#0b1020;color:#f3b719;
                    border:1px solid #293650;border-radius:8px;
                    overflow-wrap:anywhere">${escapeHTML(uri)}</textarea>

                <button class="primary-btn"
                    style="margin-top:12px"
                    onclick="copyPaymentUri()">
                    Copy Payment URI
                </button>

                <div style="margin-top:25px;text-align:center">
                    <h3>Scan QR Code</h3>

                    <img
                        src="${qrDataUrl}"
                        alt="ZIP-321 Zcash payment QR code"
                        style="width:280px;max-width:100%;
                        padding:12px;background:white;
                        border-radius:10px;margin-top:12px"
                    >

                    <p style="margin-top:12px;color:#aab7d0;font-size:13px">
                        Scan with a compatible Zcash wallet.
                    </p>
                </div>

                <p style="margin-top:20px;color:#aab7d0;font-size:13px">
                    This tool creates a payment request only.
                    It does not send funds or access your wallet.
                    Verify the address and amount before making a payment.
                </p>
            </div>
        `;

    } catch (error) {
        console.error("ZIP-321 generation error:", error);

        result.textContent =
            "Could not generate the payment request. Check the browser console.";
    }
}

// --------------------------------------------------
// COPY PAYMENT URI
// --------------------------------------------------

async function copyPaymentUri() {
    const field = document.getElementById("generatedUri");

    if (!field) return;

    try {
        await navigator.clipboard.writeText(field.value);
        alert("ZIP-321 Payment URI copied!");
    } catch (error) {
        console.error("Copy error:", error);
        alert("Unable to copy. Please select and copy the URI manually.");
    }
}

// --------------------------------------------------
// REGISTER BUTTON FUNCTIONS
// --------------------------------------------------

Object.assign(window, {
    showLesson,
    showTool,
    inspectAddress,
    clearAddress,
    simulatePrivacy,
    calculateZec,
    generatePaymentRequest,
    copyPaymentUri
});

console.log("Zcash Companion UI initialized.");
