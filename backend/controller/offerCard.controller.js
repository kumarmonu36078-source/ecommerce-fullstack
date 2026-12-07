
import offerCard from "../model/offerCard.model.js";

// CREATE OFFER CARD
export const createNewOfferCard = async (req, res) => {
  const { offerName, discountType, discountValue, description } = req.body;

  const offerCardData = {
    offerName,
    discountType,
    discountValue,
    description,
  };

  if (req.file) {
    offerCardData.image = {
      public_id: req.file.filename,
      secure_url: req.file.path,
    };
  }

  const offer = await offerCard.create(offerCardData);

  return res.status(201).json({
    success: true,
    message: "Offer Created Successfully",
    data: offer,
  });
};

// GET ALL OFFER CARDS
export const getAllOfferCard = async (req, res) => {
  try {
    const offercards = await offerCard.find();
    return res.status(200).json(offercards);
  } catch (error) {
    return res.status(500).json({ message: "Error fetching offers", error });
  }
};

// GET OFFER BY ID
export const getOfferById = async (req, res) => {
  try {
    const singleOffer = await offerCard.findById(req.params.id);

    if (!singleOffer) {
      return res.status(404).json({ message: "Offer not found" });
    }

    return res.status(200).json({
      message: "Offer fetched successfully",
      data: singleOffer,
    });
  } catch (error) {
    return res.status(500).json({ message: "Error fetching offer", error });
  }
};

// UPDATE OFFER CARD
export const updateOffer = async (req, res) => {
  try {
    const updatedOffer = await offerCard.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedOffer) {
      return res.status(404).json({ message: "Offer not found" });
    }

    return res.status(200).json({
      message: "Offer updated successfully",
      data: updatedOffer,
    });
  } catch (error) {
    return res.status(500).json({ message: "Error updating offer", error });
  }
};

// DELETE OFFER CARD
export const deleteOffer = async (req, res) => {
  try {
    const deletedOffer = await offerCard.findByIdAndDelete(req.params.id);

    if (!deletedOffer) {
      return res.status(404).json({ message: "Offer not found" });
    }

    return res.status(200).json({
      message: "Offer deleted successfully",
      data: deletedOffer,
    });
  } catch (error) {
    return res.status(500).json({ message: "Error deleting offer", error });
  }
};
