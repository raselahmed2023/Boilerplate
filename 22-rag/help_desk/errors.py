"""Problems that the program can explain to the person using it."""


class HelpDeskError(Exception):
    """The parent of every expected error in this program."""


class DocumentError(HelpDeskError):
    """A document can't be used as it is."""


class IndexMismatchError(HelpDeskError):
    """The saved index was made with other settings than the ones in use now."""


class AnswerError(HelpDeskError):
    """The language model gave no usable answer."""
