#include "Move.h"

std::string Move::toUCI() const {
    std::string result;

    result += ('a' + (from % 8));
    result += ('1' + (7 - from / 8));

    result += ('a' + (to % 8));
    result += ('1' + (7 - to / 8));

    if (isPromotion) {
        result += promotionPiece;
    }

    return result;
}