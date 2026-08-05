import * as quoteRepository from "../repositories/quote.repository.js";

import {
  comparePrice,
} from "./pricing.service.js";

import {
  QUOTE_STATUS,
} from "../../../constants/rfq/quoteStatuses.js";



/**
 * Submit operator quote
 */
export const submitQuote = async ({
  rfq,
  operator,
  quoteData,
}) => {

  const quote = await quoteRepository.createQuote({

    rfqId:
      rfq._id,


    operatorId:
      operator._id,


    aircraftId:
      quoteData.aircraftId,


    price:
      quoteData.price,


    currency:
      quoteData.currency || "USD",


    status:
      QUOTE_STATUS.SUBMITTED,


    submittedAt:
      new Date(),

  });


  return quote;

};



/**
 * Get quotes for broker review
 */
export const getQuotesForRFQ = async (
  rfqId
) => {

  return quoteRepository.findQuotesByRFQ(
    rfqId
  );

};



/**
 * Evaluate quote pricing
 */
export const evaluateQuote = ({
  quote,
  estimatedPrice,
}) => {


  return comparePrice({

    quotedPrice:
      quote.price,


    estimatedPrice,

  });

};



/**
 * Accept quote
 */
export const acceptQuote = async (
  quoteId
) => {


  return quoteRepository.acceptQuote(
    quoteId
  );

};



/**
 * Reject quote
 */
export const rejectQuote = async (
  quoteId
) => {

  return quoteRepository.rejectQuote(
    quoteId
  );

};



/**
 * Create quote revision
 *
 * Used when operator changes:
 * - price
 * - aircraft
 * - schedule
 */
export const createRevision = async ({
  quoteId,
  changes,
  reason,
}) => {


  return quoteRepository.createQuoteRevision({

    quoteId,


    changes,


    reason,


    createdAt:
      new Date(),

  });

};



/**
 * Update quote status
 */
export const updateQuoteStatus = async ({
  quoteId,
  status,
}) => {


  return quoteRepository.updateQuoteStatus(
    quoteId,
    status
  );

};



/**
 * Determine best quote
 *
 * Used by broker dashboard.
 */
export const selectBestQuote = (
  quotes
) => {


  if (!quotes.length) {
    return null;
  }


  return quotes.sort(
    (
      a,
      b
    ) =>
      a.price -
      b.price
  )[0];

};



export default {
  submitQuote,
  getQuotesForRFQ,
  evaluateQuote,
  acceptQuote,
  rejectQuote,
  createRevision,
  updateQuoteStatus,
  selectBestQuote,
};