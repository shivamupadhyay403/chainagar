// Edit real details here. Everything (pages, SEO, sitemap) reads from this file.
export const site = {
  name: "Chai Nagar",
  hindi: "चाय नगर",
  fullName: "Chai Nagar, Bhadohi",
  url: "https://www.chainagar.in", // TODO: your real domain
  phone: "", // TODO: e.g. "+91 98765 43210"
  phoneRaw: "", // TODO: e.g. "+919876543210"
  address: "Bhadohi, Uttar Pradesh", // TODO: add street / landmark and pincode
  hours: "", // TODO: e.g. "सुबह 6 बजे से रात 10 बजे तक / 6 AM to 10 PM"
  description: "Chai Nagar in Bhadohi serves kulhad chai, adrak masala chai, coffee, milkshakes, momos, pizza, burgers and more. Stop by for a cup of tea made the way Bhadohi likes it.",
  keywords: ["chai in Bhadohi", "tea stall Bhadohi", "kulhad chai Bhadohi", "Chai Nagar Bhadohi", "best chai near me Bhadohi", "cafe Bhadohi", "momos Bhadohi", "pizza Bhadohi"],
};

// Prices taken from the Chai Nagar printed menu (photo). Format: [hindi, english, price].
// Remove the price from an item to hide it. A price can also be text, e.g. "50 / 60".
export const rates = [
  ["चाय", [
    ["इलायची-अदरक चाय", "Elaichi-Adrak chai", 20],
    ["मसाला चाय", "Masala chai", 20],
    ["रोज़ चाय", "Rose chai", 20],
    ["पान चाय", "Pan chai", 20],
    ["नींबू चाय", "Nimbu chai", 20],
    ["चॉकलेट चाय", "Chocolate chai", 25],
  ]],
  ["गरम कॉफ़ी", [
    ["सादी कॉफ़ी", "Plain", 30],
    ["हेज़लनट", "Hazelnut", 40],
    ["कैरामेल", "Caramel", 40],
    ["रास्पबेरी", "Raspberry", 40],
  ]],
  ["कोल्ड कॉफ़ी", [
    ["सादी कोल्ड कॉफ़ी", "Plain", 69],
    ["हेज़लनट", "Hazelnut", 79],
    ["कैरामेल", "Caramel", 79],
    ["रास्पबेरी", "Raspberry", 79],
  ]],
  ["मॉकटेल", [
    ["मोजिटो", "Mojito", 69],
    ["ब्लू कुराकाओ", "Blue curacao", 69],
    ["ग्रीन एप्पल", "Green apple", 69],
    ["वॉटरमेलन", "Watermelon", 69],
    ["ब्लैक करंट", "Black currant", 69],
    ["लेमन आइस टी", "Lemon ice tea", 69],
    ["माल्ट बीयर", "Malt beer", 79],
  ]],
  ["मिल्क शेक", [
    ["मैंगो", "Mango", 79],
    ["बनाना", "Banana", 79],
    ["स्ट्रॉबेरी", "Strawberry", 79],
    ["बटरस्कॉच", "Butter scotch", 79],
    ["लीची", "Litchi", 79],
    ["कीवी", "Kiwi", 79],
    ["ओरियो", "Oreo", 89],
    ["किटकैट", "Kitkat", 89],
  ]],
  ["रोल", [
    ["वेज चीज़ रोल", "Veg cheese roll", 70],
    ["चीज़ कॉर्न मेयो रोल", "Cheese corn mayo roll", 80],
    ["तंदूरी पनीर रोल", "Tandoori paneer roll", 90],
    ["मशरूम कॉर्न रोल", "Mushroom corn roll", 90],
    ["लोडेड रोल", "Loaded roll", 99],
  ]],
  ["मैगी", [
    ["वेज मैगी", "Veg maggie", 50],
    ["वेज मसाला मैगी", "Veg masala maggie", 60],
    ["शेज़वान मैगी", "Schezwan maggie", 70],
    ["चीज़ कॉर्न मैगी", "Cheese corn maggie", 80],
    ["तंदूरी पनीर मैगी", "Tandoori paneer maggie", 90],
    ["कैफ़े स्पेशल मैगी", "Cafe special maggie", 99],
  ]],
  ["सैंडविच", [
    ["कोलस्लॉ सैंडविच", "Coleslaw sandwich", 50],
    ["आलू मसाला सैंडविच", "Aloo masala sandwich", 50],
    ["बॉम्बे मसाला सैंडविच", "Bombay masala sandwich", 60],
    ["चीज़ कॉर्न मेयो सैंडविच", "Cheese corn mayo sandwich", 70],
    ["तंदूरी पनीर सैंडविच", "Tandoori paneer sandwich", 80],
    ["पिज़्ज़ा सैंडविच", "Pizza sandwich", 90],
    ["लोडेड सैंडविच", "Loaded sandwich", 99],
  ]],
  ["बर्गर", [
    ["वेज बर्गर", "Veg burger", 60],
    ["वेज चीज़ बर्गर", "Veg cheese burger", 70],
    ["पनीर बर्गर", "Paneer burger", 80],
    ["पनीर चीज़ बर्गर", "Paneer cheese burger", 90],
  ]],
  ["पिज़्ज़ा", [
    ["मार्गरीटा पिज़्ज़ा", "Margherita pizza", 149],
    ["वेज चीज़ पिज़्ज़ा", "Veg cheese pizza", 169],
    ["तंदूरी पनीर चीज़ पिज़्ज़ा", "Tandoori paneer cheese pizza", 179],
    ["मशरूम बेबी कॉर्न पिज़्ज़ा", "Mushroom baby corn pizza", 189],
    ["लोडेड पिज़्ज़ा", "Loaded pizza", 219],
  ]],
  ["चाइनीज़ कॉर्नर", [
    ["वेज नूडल्स", "Veg noodles", 79],
    ["हक्का नूडल्स", "Hakka noodles", 79],
    ["शेज़वान नूडल्स", "Schezwan noodles", 89],
    ["पनीर नूडल्स", "Paneer noodles", 99],
    ["चिली पनीर", "Chilli paneer", 149],
    ["वेज फ्राइड राइस", "Veg fried rice", 79],
    ["शेज़वान फ्राइड राइस", "Schezwan fried rice", 89],
    ["पनीर फ्राइड राइस", "Paneer fried rice", 99],
    ["वेज मंचूरियन", "Veg manchurian", 129],
    ["चिली पोटैटो", "Chilli potato", 129],
  ]],
  ["फ्रेंच फ्राइज़", [
    ["क्लासिक फ्राइज़", "Classic fries", 80],
    ["थाउज़ेंड आइलैंड फ्राइज़", "Thousand island fries", 90],
    ["तंदूरी मेयो फ्राइज़", "Tandoori mayo fries", 90],
    ["पेरी पेरी फ्राइज़", "Peri peri fries", 100],
  ]],
  ["मोमोज़", [
    ["वेज मोमोज़ (स्टीम / फ्राइड)", "Veg momos (steam / fried)", "50 / 60"],
  ]],
  ["स्मॉल बाइट्स", [
    ["मस्का बन", "Maska bun", 30],
    ["गार्लिक मसाला बन", "Garlic masala bun", 40],
    ["चीज़ गार्लिक बन", "Cheese garlic bun", 50],
  ]],
  ["कॉम्बो", [
    ["मसाला बन + चाय", "Masala bun + tea", 45],
    ["फ्राइज़ + चाय", "Fries + tea", 99],
    ["बॉम्बे मसाला सैंडविच + फ्राइज़ + चाय (2)", "Bombay masala sandwich + fries + tea (2)", 149],
    ["वेज मसाला मैगी + पेरी पेरी फ्राइज़ + CC/MS/MKT", "Veg masala maggie + peri peri fries + CC/MS/MKT", 189],
    ["तंदूरी पनीर रोल + फ्राइज़ + CC/MS/MKT", "Tandoori paneer roll + fries + CC/MS/MKT", 199],
    ["वेज चीज़ बर्गर + तंदूरी पनीर चीज़ पिज़्ज़ा + CC/MS/MKT", "Veg cheese burger + tandoori paneer cheese pizza + CC/MS/MKT", 279],
    ["वेज बर्गर + वेज चीज़ पिज़्ज़ा + कोलस्लॉ + पेरी पेरी फ्राइज़ + CC/MS/MKT", "Veg burger + veg cheese pizza + coleslaw + peri peri fries + CC/MS/MKT", 389],
  ]],
];

// Offers printed on the menu. Show these on the menu page if you like.
export const offers = [
  "Any two sandwich: Rs. 10 off",
  "Any two pizza: fries free",
];
